import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  enrollmentId: z.string().min(1),
  assignmentId: z.string().min(1),
  submissionText: z.string().min(10).max(10000),
  attachmentUrl: z.string().url().optional().or(z.literal("")),
});

export async function POST(request: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Sign in to submit assignments." }, { status: 401 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Add a submission of at least 10 characters." }, { status: 400 });
  }

  const enrollment = await prisma.enrollment.findUnique({
    where: { id: parsed.data.enrollmentId },
    include: { programme: true, masterclass: true },
  });
  if (!enrollment || (enrollment.userId !== user.id && enrollment.email.toLowerCase() !== user.email.toLowerCase())) {
    return NextResponse.json({ error: "You do not have access to this enrolment." }, { status: 403 });
  }
  if (enrollment.status !== "active") {
    return NextResponse.json({ error: "Assignments unlock after payment is confirmed." }, { status: 403 });
  }

  const assignment = await prisma.assignment.findUnique({ where: { id: parsed.data.assignmentId } });
  const programmeTitle = enrollment.programme?.title ?? enrollment.masterclass?.title ?? "";
  const allowed = assignment && (assignment.programmeId === enrollment.programmeId || assignment.programmeName === programmeTitle);
  if (!allowed) return NextResponse.json({ error: "Assignment not found for this enrolment." }, { status: 404 });

  const submission = await prisma.assignmentSubmission.upsert({
    where: { assignmentId_enrollmentId: { assignmentId: assignment.id, enrollmentId: enrollment.id } },
    update: {
      userId: user.id,
      submissionText: parsed.data.submissionText,
      attachmentUrl: parsed.data.attachmentUrl || null,
      status: "submitted",
      score: null,
      feedback: null,
      reviewedAt: null,
      submittedAt: new Date(),
    },
    create: {
      assignmentId: assignment.id,
      enrollmentId: enrollment.id,
      userId: user.id,
      submissionText: parsed.data.submissionText,
      attachmentUrl: parsed.data.attachmentUrl || null,
      status: "submitted",
    },
  });

  return NextResponse.json({ submission }, { status: 201 });
}
