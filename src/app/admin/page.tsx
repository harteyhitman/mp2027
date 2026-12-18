import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Badge, SectionHeading } from "@/components/ui";
import { LogoutButton } from "@/components/logout-button";
import { StatusToggle } from "@/components/admin-controls";
import { AdminFieldForm } from "@/components/admin-field-form";
import { AdminSelectForm } from "@/components/admin-select-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin CMS",
  robots: { index: false, follow: false },
};

const enquiryStatuses = ["new", "contacted", "qualified", "closed"];
const enrolmentStatuses = ["pending_payment", "active", "refunded", "cancelled"];
const paymentStatuses = ["pending", "paid", "failed", "refunded"];
const userRoles = ["learner", "admin"];
const submissionStatuses = ["submitted", "in_review", "graded", "returned"];

export default async function AdminPage() {
  const admin = await requireUser("admin");
  if (!admin) redirect("/admin/login");

  const [programmes, masterclasses, facilitators, paths, resources, events, testimonials, stories, enquiries, enrollments, payments, users, announcements, assignments, submissions, courseModules] = await Promise.all([
    prisma.programme.findMany({ orderBy: { title: "asc" }, take: 8 }),
    prisma.masterclass.findMany({ orderBy: { title: "asc" }, take: 8 }),
    prisma.facilitator.findMany({ orderBy: { name: "asc" }, take: 8 }),
    prisma.learningPath.findMany({ orderBy: { title: "asc" } }),
    prisma.resource.findMany({ orderBy: { title: "asc" }, take: 8 }),
    prisma.eventItem.findMany({ orderBy: { createdAt: "asc" }, take: 8 }),
    prisma.testimonial.findMany({ orderBy: { order: "asc" }, take: 8 }),
    prisma.successStory.findMany({ orderBy: { createdAt: "asc" }, take: 8 }),
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.enrollment.findMany({ orderBy: { createdAt: "desc" }, take: 10, include: { programme: true, masterclass: true } }),
    prisma.payment.findMany({ orderBy: { createdAt: "desc" }, take: 10, include: { enrollment: true } }),
    prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.announcement.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.assignment.findMany({ orderBy: { createdAt: "asc" }, take: 8 }),
    prisma.assignmentSubmission.findMany({ orderBy: { submittedAt: "desc" }, take: 12, include: { assignment: true, enrollment: true, user: true } }),
    prisma.courseModule.findMany({ orderBy: [{ programmeId: "asc" }, { order: "asc" }], take: 12, include: { programme: true } }),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div><SectionHeading eyebrow="Admin CMS" title={`Welcome, ${admin.name}`} description="Manage content, learners, payments, enquiries, assignments, and learning operations." /></div>
        <div className="flex gap-2"><Link href="/" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-navy">View site</Link><LogoutButton next="/admin/login" /></div>
      </div>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-8">
        {[["Programmes", programmes.length], ["Masterclasses", masterclasses.length], ["Facilitators", facilitators.length], ["Enquiries", enquiries.length], ["Enrolments", enrollments.length], ["Payments", payments.length], ["Users", users.length], ["Announcements", announcements.length]].map(([label, value]) => <div key={String(label)} className="rounded-3xl bg-navy p-5 text-white"><p className="font-display text-3xl font-extrabold text-gold">{value}</p><p className="mt-1 text-sm font-semibold text-slate-300">{label}</p></div>)}
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-extrabold text-navy">Enquiries</h2>
        <div className="mt-4 overflow-x-auto rounded-3xl border border-slate-200 bg-white">
          <table className="min-w-full text-sm"><thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Interest</th><th className="px-4 py-3">Message</th><th className="px-4 py-3">Status</th></tr></thead><tbody>{enquiries.map((item) => <tr key={item.id} className="border-t border-slate-100 align-top"><td className="px-4 py-3 font-semibold text-navy">{item.name}<p className="text-xs font-normal text-slate-400">{item.email}</p></td><td className="px-4 py-3">{item.type}</td><td className="px-4 py-3">{item.interest || "—"}</td><td className="max-w-xs px-4 py-3 text-slate-600">{item.message}</td><td className="px-4 py-3"><AdminSelectForm endpoint="/api/admin/enquiries" id={item.id} field="status" label="Status" defaultValue={item.status} options={enquiryStatuses} /></td></tr>)}</tbody></table>
        </div>
      </section>

      <section className="mt-12 grid gap-8 xl:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">Enrolments</h2>
          <div className="mt-4 overflow-x-auto rounded-3xl border border-slate-200 bg-white">
            <table className="min-w-full text-sm"><thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Reference</th><th className="px-4 py-3">Learner</th><th className="px-4 py-3">Item</th><th className="px-4 py-3">Status</th></tr></thead><tbody>{enrollments.map((item) => <tr key={item.id} className="border-t border-slate-100 align-top"><td className="px-4 py-3 font-mono text-xs">{item.reference}</td><td className="px-4 py-3 font-semibold text-navy">{item.learnerName}<p className="text-xs font-normal text-slate-400">{item.email}</p></td><td className="px-4 py-3">{item.programme?.title ?? item.masterclass?.title ?? item.kind}</td><td className="px-4 py-3"><AdminSelectForm endpoint="/api/admin/enrollments" id={item.id} field="status" label="Status" defaultValue={item.status} options={enrolmentStatuses} /></td></tr>)}</tbody></table>
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">Payments</h2>
          <div className="mt-4 overflow-x-auto rounded-3xl border border-slate-200 bg-white">
            <table className="min-w-full text-sm"><thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Reference</th><th className="px-4 py-3">Learner</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Status</th></tr></thead><tbody>{payments.map((item) => <tr key={item.id} className="border-t border-slate-100 align-top"><td className="px-4 py-3 font-mono text-xs">{item.reference}</td><td className="px-4 py-3 font-semibold text-navy">{item.enrollment?.learnerName ?? "—"}<p className="text-xs font-normal text-slate-400">{item.provider}</p></td><td className="px-4 py-3">{item.amount ? `${item.amount} ${item.currency}` : "Pending"}</td><td className="px-4 py-3"><AdminSelectForm endpoint="/api/admin/payments" id={item.id} field="status" label="Status" defaultValue={item.status} options={paymentStatuses} /></td></tr>)}</tbody></table>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-8 xl:grid-cols-[1fr_0.8fr]">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">Users</h2>
          <div className="mt-4 overflow-x-auto rounded-3xl border border-slate-200 bg-white">
            <table className="min-w-full text-sm"><thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Role</th></tr></thead><tbody>{users.map((item) => <tr key={item.id} className="border-t border-slate-100 align-top"><td className="px-4 py-3 font-semibold text-navy">{item.name}<AdminFieldForm endpoint="/api/admin/users" id={item.id} field="name" label="Name" defaultValue={item.name} /></td><td className="px-4 py-3">{item.email}</td><td className="px-4 py-3"><AdminSelectForm endpoint="/api/admin/users" id={item.id} field="role" label="Role" defaultValue={item.role} options={userRoles} /></td></tr>)}</tbody></table>
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">Announcements</h2>
          <div className="mt-4 space-y-3">{announcements.map((item) => <details key={item.id} className="rounded-3xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-navy">{item.title} · {item.published ? "Published" : "Draft"}</summary><div className="mt-3"><StatusToggle endpoint="/api/admin/announcements" id={item.id} field="published" value={item.published} label="Published" /></div><AdminFieldForm endpoint="/api/admin/announcements" id={item.id} field="body" label="Body" defaultValue={item.body} multiline /></details>)}</div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-extrabold text-navy">Assignments</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {assignments.map((item) => (
            <details key={item.id} className="rounded-3xl border border-slate-200 bg-white p-5">
              <summary className="cursor-pointer font-semibold text-navy">{item.title} · {item.programmeName} · {item.status}</summary>
              <AdminFieldForm endpoint="/api/admin/assignments" id={item.id} field="title" label="Title" defaultValue={item.title} />
              <AdminFieldForm endpoint="/api/admin/assignments" id={item.id} field="programmeName" label="Programme name" defaultValue={item.programmeName} />
              <AdminFieldForm endpoint="/api/admin/assignments" id={item.id} field="dueDate" label="Due date" defaultValue={item.dueDate} />
              <AdminFieldForm endpoint="/api/admin/assignments" id={item.id} field="description" label="Description" defaultValue={item.description} multiline />
              <AdminSelectForm endpoint="/api/admin/assignments" id={item.id} field="status" label="Status" defaultValue={item.status} options={["draft", "published", "closed"]} />
            </details>
          ))}
          {assignments.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-slate-500 lg:col-span-2">No assignments yet.</div> : null}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-extrabold text-navy">Assignment submissions</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {submissions.map((submission) => (
            <details key={submission.id} className="rounded-3xl border border-slate-200 bg-white p-5">
              <summary className="cursor-pointer"><div className="flex items-center justify-between gap-3"><h3 className="font-display font-bold text-navy">{submission.assignment.title}</h3><Badge tone={submission.status === "graded" ? "green" : "amber"}>{submission.status.replace(/_/g, " ")}</Badge></div><p className="mt-1 text-xs text-slate-500">{submission.user.name} · {submission.enrollment.reference} · {submission.assignment.programmeName}</p></summary>
              <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">{submission.submissionText}</p>
              {submission.attachmentUrl ? <a href={submission.attachmentUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-blue">Open attachment →</a> : null}
              <AdminSelectForm endpoint="/api/admin/submissions" id={submission.id} field="status" label="Review status" defaultValue={submission.status} options={submissionStatuses} />
              <AdminFieldForm endpoint="/api/admin/submissions" id={submission.id} field="score" label="Score (%)" defaultValue={submission.score ?? ""} />
              <AdminFieldForm endpoint="/api/admin/submissions" id={submission.id} field="feedback" label="Feedback" defaultValue={submission.feedback ?? ""} multiline />
            </details>
          ))}
          {submissions.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-slate-500 lg:col-span-2">No assignment submissions yet.</div> : null}
        </div>
      </section>

      <section className="mt-14 space-y-8">
        <div><h2 className="font-display text-2xl font-extrabold text-navy">Programme content</h2><p className="mt-1 text-sm text-slate-500">Edit summaries, pricing labels, schedules, and publishing flags. Open a record to update fields.</p></div>
        <div className="grid gap-4 lg:grid-cols-2">
          {programmes.map((programme) => (
            <details key={programme.id} className="rounded-3xl border border-slate-200 bg-white p-5">
              <summary className="cursor-pointer list-none"><div className="flex items-center justify-between gap-3"><div><h3 className="font-display font-bold text-navy">{programme.title}</h3><p className="text-xs text-slate-500">{programme.category} · {programme.status}</p></div><StatusToggle endpoint="/api/admin/programmes" id={programme.id} field="featured" value={programme.featured} label="Featured" /></div></summary>
              <AdminFieldForm endpoint="/api/admin/programmes" id={programme.id} field="summary" label="Summary" defaultValue={programme.summary} multiline />
              <AdminFieldForm endpoint="/api/admin/programmes" id={programme.id} field="priceLabel" label="Price label" defaultValue={programme.priceLabel} />
              <AdminFieldForm endpoint="/api/admin/programmes" id={programme.id} field="priceAmount" label="Price amount" defaultValue={programme.priceAmount} />
              <AdminFieldForm endpoint="/api/admin/programmes" id={programme.id} field="schedule" label="Schedule" defaultValue={programme.schedule} />
              <AdminFieldForm endpoint="/api/admin/programmes" id={programme.id} field="imageUrl" label="Image URL" defaultValue={programme.imageUrl ?? ""} />
            </details>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-extrabold text-navy">Course modules</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {courseModules.map((module) => (
            <details key={module.id} className="rounded-3xl border border-slate-200 bg-white p-5">
              <summary className="cursor-pointer list-none"><div className="flex items-center justify-between gap-3"><div><h3 className="font-display font-bold text-navy">{module.title}</h3><p className="text-xs text-slate-500">{module.programme.title} · Module {module.order + 1} · {module.published ? "Published" : "Draft"}</p></div><StatusToggle endpoint="/api/admin/coursemodules" id={module.id} field="published" value={module.published} label="Published" /></div></summary>
              <AdminFieldForm endpoint="/api/admin/coursemodules" id={module.id} field="summary" label="Summary" defaultValue={module.summary} multiline />
              <AdminFieldForm endpoint="/api/admin/coursemodules" id={module.id} field="content" label="Content" defaultValue={module.content} multiline />
              <AdminFieldForm endpoint="/api/admin/coursemodules" id={module.id} field="videoUrl" label="Video URL" defaultValue={module.videoUrl ?? ""} />
              <AdminFieldForm endpoint="/api/admin/coursemodules" id={module.id} field="resourceUrl" label="Resource URL" defaultValue={module.resourceUrl ?? ""} />
            </details>
          ))}
          {courseModules.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-slate-500 lg:col-span-2">No course modules yet.</div> : null}
        </div>
      </section>

      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">Masterclasses</h2>
          <div className="mt-4 space-y-3">{masterclasses.map((item) => <details key={item.id} className="rounded-3xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-navy">{item.title} <span className="ml-2 text-xs text-slate-500">{item.status}</span></summary><AdminFieldForm endpoint="/api/admin/masterclasses" id={item.id} field="dateLabel" label="Date label" defaultValue={item.dateLabel} /><AdminFieldForm endpoint="/api/admin/masterclasses" id={item.id} field="priceLabel" label="Price label" defaultValue={item.priceLabel} /><AdminFieldForm endpoint="/api/admin/masterclasses" id={item.id} field="priceAmount" label="Price amount" defaultValue={item.priceAmount} /><AdminFieldForm endpoint="/api/admin/masterclasses" id={item.id} field="imageUrl" label="Image URL" defaultValue={item.imageUrl ?? ""} /></details>)}</div>
        </div>
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">Resources & events</h2>
          <div className="mt-4 space-y-3">{resources.map((item) => <details key={item.id} className="rounded-3xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-navy">{item.title}</summary><AdminFieldForm endpoint="/api/admin/resources" id={item.id} field="excerpt" label="Excerpt" defaultValue={item.excerpt} multiline /><AdminFieldForm endpoint="/api/admin/resources" id={item.id} field="fileUrl" label="File URL" defaultValue={item.fileUrl ?? ""} /></details>)}{events.map((item) => <details key={item.id} className="rounded-3xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-navy">{item.title} · {item.type}</summary><div className="mt-3"><StatusToggle endpoint="/api/admin/events" id={item.id} field="published" value={item.published} label="Published" /></div><AdminFieldForm endpoint="/api/admin/events" id={item.id} field="dateLabel" label="Date label" defaultValue={item.dateLabel} /></details>)}</div>
        </div>
      </section>

      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <div><h2 className="font-display text-2xl font-extrabold text-navy">Testimonials</h2><div className="mt-4 space-y-3">{testimonials.map((item) => <details key={item.id} className="rounded-3xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-navy">{item.name}</summary><div className="mt-3"><StatusToggle endpoint="/api/admin/testimonials" id={item.id} field="featured" value={item.featured} label="Featured" /></div><AdminFieldForm endpoint="/api/admin/testimonials" id={item.id} field="quote" label="Quote" defaultValue={item.quote} multiline /><AdminFieldForm endpoint="/api/admin/testimonials" id={item.id} field="photoUrl" label="Photo URL" defaultValue={item.photoUrl ?? ""} /></details>)}</div></div>
        <div><h2 className="font-display text-2xl font-extrabold text-navy">Success stories</h2><div className="mt-4 space-y-3">{stories.map((item) => <details key={item.id} className="rounded-3xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-navy">{item.name}</summary><div className="mt-3"><StatusToggle endpoint="/api/admin/successstories" id={item.id} field="featured" value={item.featured} label="Featured" /></div><AdminFieldForm endpoint="/api/admin/successstories" id={item.id} field="outcome" label="Outcome" defaultValue={item.outcome} /><AdminFieldForm endpoint="/api/admin/successstories" id={item.id} field="photoUrl" label="Photo URL" defaultValue={item.photoUrl ?? ""} /></details>)}</div></div>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-extrabold text-navy">Learning paths & facilitators</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {paths.map((item) => <details key={item.id} className="rounded-3xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-navy">{item.title}</summary><div className="mt-3"><StatusToggle endpoint="/api/admin/learningpaths" id={item.id} field="featured" value={item.featured} label="Featured" /></div><AdminFieldForm endpoint="/api/admin/learningpaths" id={item.id} field="summary" label="Summary" defaultValue={item.summary} multiline /></details>)}
          {facilitators.map((item) => <details key={item.id} className="rounded-3xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-navy">{item.name}</summary><div className="mt-3"><StatusToggle endpoint="/api/admin/facilitators" id={item.id} field="featured" value={item.featured} label="Featured" /></div><AdminFieldForm endpoint="/api/admin/facilitators" id={item.id} field="bio" label="Bio" defaultValue={item.bio} multiline /><AdminFieldForm endpoint="/api/admin/facilitators" id={item.id} field="photoUrl" label="Photo URL" defaultValue={item.photoUrl ?? ""} /></details>)}
        </div>
      </section>
    </div>
  );
}
