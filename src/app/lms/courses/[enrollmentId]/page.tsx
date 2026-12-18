import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { asArray } from "@/lib/utils";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";
import { ModuleToggle } from "@/components/module-toggle";
import { AssignmentSubmissionForm } from "@/components/assignment-submission-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Course",
  robots: { index: false, follow: false },
};

export default async function CoursePage({ params }: { params: Promise<{ enrollmentId: string }> }) {
  const user = await requireUser();
  if (!user) redirect("/lms/login");
  const { enrollmentId } = await params;

  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId },
    include: {
      programme: { include: { courseModules: { where: { published: true }, orderBy: { order: "asc" } } } },
      masterclass: true,
      progress: true,
      certificate: true,
      payments: { orderBy: { createdAt: "desc" } },
    },
  });

  const isOwner = enrollment && (enrollment.userId === user.id || enrollment.email.toLowerCase() === user.email.toLowerCase());
  if (!enrollment || !isOwner) notFound();

  const title = enrollment.programme?.title ?? enrollment.masterclass?.title ?? "Mentor Partners programme";
  const progress = enrollment.progress.find((item) => item.id === `${enrollment.id}-progress`);
  const completedIds = new Set(asArray<string>(progress?.completedModuleIds));
  const totalModules = enrollment.kind === "masterclass" ? 1 : enrollment.programme?.courseModules.length ?? 0;
  const completedModules = enrollment.kind === "masterclass"
    ? (completedIds.has(`masterclass:${enrollment.masterclassId}`) ? 1 : 0)
    : completedIds.size;
  const percent = totalModules ? Math.round((completedModules / totalModules) * 100) : 0;

  const programmeTitle = enrollment.programme?.title ?? enrollment.masterclass?.title ?? "";
  const assignments = await prisma.assignment.findMany({
    where: {
      status: "published",
      OR: [
        ...(enrollment.programmeId ? [{ programmeId: enrollment.programmeId }] : []),
        { programmeName: programmeTitle },
      ],
    },
    include: { submissions: { where: { enrollmentId: enrollment.id } } },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Link href="/lms/dashboard" className="text-sm font-semibold text-blue hover:text-navy">← Back to dashboard</Link>
      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex flex-wrap gap-2"><Badge tone="blue">{enrollment.kind}</Badge><Badge tone={enrollment.status === "active" ? "green" : "amber"}>{enrollment.status}</Badge>{enrollment.certificate ? <Badge tone="green">Certificate issued</Badge> : null}</div>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy">{title}</h1>
          <p className="mt-2 text-slate-600">Reference {enrollment.reference} · Cohort {enrollment.cohort}</p>
        </div>
        <div className="w-full max-w-sm">
          <div className="flex justify-between text-sm font-semibold text-slate-600"><span>Course progress</span><span>{completedModules}/{totalModules} · {percent}%</span></div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue transition-all" style={{ width: `${percent}%` }} /></div>
        </div>
      </div>

      {enrollment.status !== "active" ? (
        <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <h2 className="font-display text-xl font-extrabold">Payment pending</h2>
          <p className="mt-2 text-sm">Course content unlocks after payment is confirmed. <Link className="font-semibold underline" href={`/checkout/${enrollment.reference}`}>Continue to checkout</Link>.</p>
        </div>
      ) : null}

      <section className="mt-10">
        <SectionHeading eyebrow="Course outline" title={enrollment.kind === "masterclass" ? "Masterclass experience" : "Programme modules"} description="Work through each module, use the linked resources, and mark items complete as you progress." />
        <div className="mt-6 space-y-4">
          {enrollment.kind === "masterclass" && enrollment.masterclass ? (
            <article className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <Badge tone="navy">Live clinic</Badge>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-navy">{enrollment.masterclass.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{enrollment.masterclass.description}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">{enrollment.masterclass.dateLabel} · {enrollment.masterclass.timeLabel} · {enrollment.masterclass.format}</p>
                </div>
                <ModuleToggle enrollmentId={enrollment.id} itemType="masterclass" itemId={enrollment.masterclass.id} completed={completedIds.has(`masterclass:${enrollment.masterclass.id}`)} label="Mark complete" />
              </div>
            </article>
          ) : null}

          {enrollment.programme?.courseModules.map((module, index) => {
            const completed = completedIds.has(module.id);
            return (
              <article key={module.id} className={`rounded-3xl border bg-white p-6 ${completed ? "border-emerald-200" : "border-slate-200"}`}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-4">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-display font-extrabold ${completed ? "bg-emerald-100 text-emerald-800" : "bg-blue-50 text-blue"}`}>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2"><h3 className="font-display text-lg font-extrabold text-navy">{module.title}</h3>{completed ? <Badge tone="green">Completed</Badge> : null}</div>
                      <p className="mt-1 text-sm text-slate-500">{module.durationMinutes ? `${module.durationMinutes} min` : "Self-paced"}</p>
                    </div>
                  </div>
                  <ModuleToggle enrollmentId={enrollment.id} itemType="module" itemId={module.id} completed={completed} label="Mark complete" />
                </div>
                {module.summary ? <p className="mt-4 text-sm leading-6 text-slate-600">{module.summary}</p> : null}
                {module.content ? <p className="mt-3 text-sm leading-7 text-slate-600">{module.content}</p> : null}
                <div className="mt-4 flex flex-wrap gap-3">
                  {module.videoUrl ? <a href={module.videoUrl} target="_blank" rel="noreferrer" className="rounded-full bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-blue">Watch lesson</a> : null}
                  {module.resourceUrl ? <a href={module.resourceUrl} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 px-4 py-2 text-xs font-bold text-navy hover:border-blue hover:text-blue">Open resource</a> : null}
                </div>
              </article>
            );
          })}
          {!enrollment.masterclass && enrollment.programme?.courseModules.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-slate-500">Course modules are being prepared for this programme.</div> : null}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading eyebrow="Assessments" title="Assignments" description="Submit practical work for facilitator review. Resubmissions are allowed until the due date." />
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {assignments.map((assignment) => {
            const submission = assignment.submissions[0] ?? null;
            return (
              <article key={assignment.id} className="rounded-3xl border border-slate-200 bg-white p-6">
                <div className="flex items-start justify-between gap-4"><div><Badge>{assignment.programmeName || programmeTitle}</Badge><h3 className="mt-3 font-display text-lg font-extrabold text-navy">{assignment.title}</h3></div><Badge tone="amber">Due {assignment.dueDate}</Badge></div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{assignment.description}</p>
                <AssignmentSubmissionForm enrollmentId={enrollment.id} assignmentId={assignment.id} submission={submission} />
              </article>
            );
          })}
          {assignments.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-slate-500 lg:col-span-2">No assignments have been published for this enrolment yet.</div> : null}
        </div>
      </section>

      {enrollment.certificate ? (
        <section className="mt-14 rounded-[2rem] bg-navy p-8 text-white">
          <Badge tone="navy">Certificate of completion</Badge>
          <h2 className="mt-4 font-display text-3xl font-extrabold">{enrollment.certificate.programmeTitle}</h2>
          <p className="mt-2 text-slate-300">Issued to {enrollment.certificate.learnerName} on {enrollment.certificate.issuedAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. Certificate reference: <span className="font-mono text-gold">{enrollment.certificate.reference}</span></p>
          <ButtonLink href="/lms/dashboard" variant="white" className="mt-6">Back to dashboard</ButtonLink>
        </section>
      ) : null}
    </div>
  );
}
