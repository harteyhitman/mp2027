import { prisma } from "@/lib/prisma";
import { asArray, reference } from "@/lib/utils";

async function totalModulesForEnrollment(enrollmentId: string) {
  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId },
    include: {
      programme: { include: { courseModules: { where: { published: true } } } },
      masterclass: true,
    },
  });
  if (!enrollment) return 0;
  if (enrollment.kind === "masterclass") return 1;
  return enrollment.programme?.courseModules.length ?? asArray<string>(enrollment.programme?.modules).length;
}

export async function ensureProgressForEnrollment(enrollmentId: string, userId?: string | null) {
  const enrollment = await prisma.enrollment.findUnique({ where: { id: enrollmentId } });
  if (!enrollment) return null;

  const effectiveUserId = userId ?? enrollment.userId;
  if (!effectiveUserId) return null;
  const totalModules = await totalModulesForEnrollment(enrollmentId);
  return prisma.progress.upsert({
    where: { id: `${enrollmentId}-progress` },
    update: { totalModules, userId: effectiveUserId },
    create: {
      id: `${enrollmentId}-progress`,
      userId: effectiveUserId,
      enrollmentId,
      completedModules: 0,
      totalModules,
      score: 0,
    },
  });
}

export async function issueCertificateForEnrollment(enrollmentId: string) {
  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId },
    include: { programme: true, masterclass: true, progress: true },
  });
  if (!enrollment?.userId || enrollment.status !== "active") return null;
  const progress = enrollment.progress.find((item) => item.id === `${enrollmentId}-progress`);
  if (!progress?.completedAt) return null;

  const programmeTitle = enrollment.programme?.title ?? enrollment.masterclass?.title ?? "Mentor Partners programme";
  return prisma.certificate.upsert({
    where: { enrollmentId },
    update: { learnerName: enrollment.learnerName, programmeTitle },
    create: {
      reference: reference("CERT"),
      enrollmentId,
      userId: enrollment.userId,
      learnerName: enrollment.learnerName,
      programmeTitle,
    },
  });
}

export async function setEnrollmentItemComplete({
  enrollmentId,
  userId,
  itemType,
  itemId,
  completed,
}: {
  enrollmentId: string;
  userId: string;
  itemType: "module" | "masterclass";
  itemId: string;
  completed: boolean;
}) {
  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId },
    include: {
      programme: { include: { courseModules: { where: { published: true }, orderBy: { order: "asc" } } } },
      masterclass: true,
      progress: true,
    },
  });
  if (!enrollment || enrollment.userId !== userId) return null;

  const storedId = itemType === "masterclass" ? `masterclass:${enrollment.masterclassId}` : itemId;
  if (itemType === "masterclass") {
    if (!enrollment.masterclassId || `masterclass:${enrollment.masterclassId}` !== storedId) return null;
  } else {
    const courseModule = enrollment.programme?.courseModules.find((item) => item.id === itemId);
    if (!courseModule) return null;
  }

  const totalModules = itemType === "masterclass" ? 1 : enrollment.programme?.courseModules.length ?? 0;
  const progress = await ensureProgressForEnrollment(enrollmentId, userId);
  if (!progress) return null;

  const completedIds = new Set(asArray<string>(progress.completedModuleIds));
  if (completed) completedIds.add(storedId);
  else completedIds.delete(storedId);

  const allComplete = totalModules > 0 && completedIds.size >= totalModules;
  const updated = await prisma.progress.update({
    where: { id: progress.id },
    data: {
      userId,
      totalModules,
      completedModules: completedIds.size,
      completedModuleIds: Array.from(completedIds),
      lastActivityAt: new Date(),
      completedAt: allComplete ? new Date() : null,
    },
  });

  await prisma.enrollment.update({ where: { id: enrollmentId }, data: { userId } });
  const certificate = allComplete ? await issueCertificateForEnrollment(enrollmentId) : null;
  return { progress: updated, certificate };
}
