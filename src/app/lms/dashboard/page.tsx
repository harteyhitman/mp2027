import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { asArray } from "@/lib/utils";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";
import { LogoutButton } from "@/components/logout-button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Learner Dashboard",
  robots: { index: false, follow: false },
};

export default async function LmsDashboardPage() {
  const user = await requireUser();
  if (!user) redirect("/lms/login");

  const enrollments = await prisma.enrollment.findMany({
    where: { OR: [{ userId: user.id }, { email: user.email }] },
    include: {
      programme: { include: { courseModules: { where: { published: true } } } },
      masterclass: true,
      payments: { orderBy: { createdAt: "desc" } },
      progress: true,
      certificate: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const programmeIds = enrollments.map((item) => item.programmeId).filter((id): id is string => Boolean(id));
  const programmeTitles = enrollments.map((item) => item.programme?.title ?? item.masterclass?.title ?? "").filter(Boolean);
  const [announcements, assignments] = await Promise.all([
    prisma.announcement.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, take: 4 }),
    prisma.assignment.findMany({
      where: {
        status: "published",
        OR: [
          ...programmeIds.map((programmeId) => ({ programmeId })),
          ...programmeTitles.map((programmeName) => ({ programmeName })),
        ],
      },
      include: { submissions: { where: { userId: user.id } } },
      orderBy: { createdAt: "asc" },
      take: 8,
    }),
  ]);

  const activeEnrollments = enrollments.filter((item) => item.status === "active").length;
  const certificates = enrollments.filter((item) => item.certificate).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <SectionHeading eyebrow="Learner dashboard" title={`Welcome back, ${user.name}`} description="Track enrolments, course progress, assignments, announcements, and certificates." />
          <div className="mt-3"><Badge tone="blue">{user.role === "admin" ? "Administrator" : "Learner"} · {user.email}</Badge></div>
        </div>
        <div className="flex gap-2"><ButtonLink href="/programmes" variant="secondary">Explore programmes</ButtonLink><LogoutButton next="/lms/login" /></div>
      </div>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {[ [String(activeEnrollments), "Active enrolments"], [String(certificates), "Certificates"], [String(assignments.length), "Open assignments"] ].map(([value, label]) => <div key={label} className="rounded-3xl bg-navy p-5 text-white"><p className="font-display text-3xl font-extrabold text-gold">{value}</p><p className="mt-1 text-sm font-semibold text-slate-300">{label}</p></div>)}
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-extrabold text-navy">My enrolments</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {enrollments.map((enrollment) => {
            const progress = enrollment.progress.find((item) => item.id === `${enrollment.id}-progress`);
            const totalModules = enrollment.kind === "masterclass" ? 1 : enrollment.programme?.courseModules.length ?? progress?.totalModules ?? 0;
            const completedModuleIds = new Set(asArray<string>(progress?.completedModuleIds));
            const completedModules = enrollment.kind === "masterclass"
              ? (completedModuleIds.has(`masterclass:${enrollment.masterclassId}`) ? 1 : 0)
              : completedModuleIds.size || progress?.completedModules || 0;
            const percent = totalModules ? Math.round((completedModules / totalModules) * 100) : 0;
            const title = enrollment.programme?.title ?? enrollment.masterclass?.title ?? "Mentor Partners programme";
            return (
              <article key={enrollment.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div><Badge tone="blue">{enrollment.kind}</Badge><h3 className="mt-3 font-display text-xl font-extrabold text-navy">{title}</h3><p className="text-sm text-slate-500">Reference {enrollment.reference} · {enrollment.cohort}</p></div>
                  <div className="flex flex-col items-end gap-2"><Badge tone={enrollment.status === "active" ? "green" : "amber"}>{enrollment.status}</Badge>{enrollment.certificate ? <Badge tone="green">Certificate</Badge> : null}</div>
                </div>
                {enrollment.status === "active" ? <div className="mt-5"><div className="flex justify-between text-xs font-semibold text-slate-500"><span>Progress</span><span>{completedModules}/{totalModules} modules · {percent}%</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue" style={{ width: `${percent}%` }} /></div></div> : <p className="mt-5 text-sm text-slate-500">Course content unlocks after payment confirmation.</p>}
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link href={`/lms/courses/${enrollment.id}`} className="rounded-full bg-blue px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600">Open course</Link>
                  <Link href={enrollment.programme ? `/programmes/${enrollment.programme.slug}` : enrollment.masterclass ? `/masterclasses/${enrollment.masterclass.slug}` : "/programmes"} className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-navy hover:border-blue hover:text-blue">View details</Link>
                  <Link href="/resources" className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-navy hover:border-blue hover:text-blue">Resources</Link>
                </div>
              </article>
            );
          })}
          {enrollments.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-slate-500 lg:col-span-2">No enrolments yet. Explore programmes to get started.</div> : null}
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-xl font-extrabold text-navy">Announcements</h2>
          <div className="mt-4 space-y-4">{announcements.map((item) => <div key={item.id} className="border-b border-slate-100 pb-4 last:border-0"><h3 className="font-semibold text-navy">{item.title}</h3><p className="mt-1 text-sm text-slate-600">{item.body}</p><p className="mt-2 text-xs text-slate-400">{item.publishedAt.toLocaleDateString("en-GB")}</p></div>)}</div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-xl font-extrabold text-navy">Assignments</h2>
          <div className="mt-4 space-y-4">
            {assignments.map((assignment) => {
              const enrollment = enrollments.find((item) => item.programmeId === assignment.programmeId || (item.programme?.title ?? item.masterclass?.title) === assignment.programmeName);
              const submission = assignment.submissions[0];
              return (
                <div key={assignment.id} className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3"><h3 className="font-semibold text-navy">{assignment.title}</h3><Badge>{assignment.dueDate}</Badge></div>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">{assignment.programmeName}</p>
                  <p className="mt-2 text-sm text-slate-600">{assignment.description}</p>
                  <div className="mt-3 flex items-center justify-between gap-3"><Badge tone={submission ? "green" : "amber"}>{submission ? submission.status.replace(/_/g, " ") : "Not submitted"}</Badge>{enrollment ? <Link href={`/lms/courses/${enrollment.id}`} className="text-sm font-semibold text-blue">Open assignment →</Link> : null}</div>
                </div>
              );
            })}
            {assignments.length === 0 ? <p className="text-sm text-slate-500">No assignments are published for your enrolments yet.</p> : null}
          </div>
        </div>
      </section>
    </div>
  );
}
