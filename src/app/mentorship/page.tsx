import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mentorship",
  description: "Apply for personalised Mentor Partners mentorship, career transition support, and ongoing workplace guidance.",
};

export default async function MentorshipPage() {
  const facilitators = await prisma.facilitator.findMany({ orderBy: [{ featured: "desc" }, { name: "asc" }], take: 4 });
  return (
    <div>
      <section className="bg-navy text-white"><div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"><Badge tone="navy">Mentorship programme · 100% online</Badge><h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Personalised industry mentorship and on-the-job support</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Mentor Partners pairs emerging, transitioning, and practising professionals with experienced industry mentors for structured plans, deliverable reviews, and workplace guidance.</p><div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="#apply" variant="white">Apply for mentorship</ButtonLink><ButtonLink href="/facilitators" variant="outline" className="border-white/30 bg-transparent text-white hover:border-white">Become a mentor</ButtonLink></div></div></section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="How mentorship works" title="Structured guidance from career transition through workplace execution" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {["Tailored mentorship plan", "Live virtual check-ins", "On-the-job support", "Global online access"].map((item, index) => <div key={item} className="rounded-3xl border border-slate-200 p-6"><span className="font-mono text-sm font-bold text-blue">0{index + 1}</span><h3 className="mt-3 font-display text-lg font-extrabold text-navy">{item}</h3><p className="mt-2 text-sm leading-6 text-slate-600">Aligned to your role, programme, and workplace challenges.</p></div>)}
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div><SectionHeading eyebrow="Mentor network" title="Guidance from practitioners" /><div className="mt-6 space-y-4">{facilitators.map((facilitator) => <div key={facilitator.id} className="flex items-center gap-4 rounded-3xl border border-slate-200 p-4"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-navy font-bold text-white">{facilitator.initials}</div><div><h3 className="font-display font-bold text-navy">{facilitator.name}</h3><p className="text-sm text-slate-500">{facilitator.title}</p></div></div>)}</div></div>
          <div id="apply"><SectionHeading eyebrow="Apply" title="Tell us what support you need" /><div className="mt-6"><EnquiryForm type="mentorship" title="mentorship" interests={["Career transition mentorship", "Programme mentorship", "Corporate team mentorship", "Become a mentor"]} /></div></div>
        </div>
      </section>
    </div>
  );
}
