import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { ProgrammeCard } from "@/components/cards";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Corporate Training",
  description: "Upskill your technology, data, product, and delivery teams with customised Mentor Partners corporate training programmes.",
};

export default async function CorporatePage() {
  const programmes = await prisma.programme.findMany({ where: { status: "published" }, take: 6 });
  return (
    <div>
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <Badge tone="navy">Corporate & enterprise training</Badge>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Upskill your technology, data, and delivery teams around real business workflows</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Mentor Partners partners with organisations to build practical capability in business analysis, data analysis, change management, product management, project management, and programme management—tailored to your tools and operating standards.</p>
            <div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="#enquire" variant="white">Request a consultation</ButtonLink><ButtonLink href="#enquire" variant="outline" className="border-white/30 bg-transparent text-white hover:border-white">Request a proposal</ButtonLink></div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/corporate.svg" alt="Corporate team training" className="h-64 w-full object-cover sm:h-80" />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="Organisational capability" title="Designed around measurable team alignment, not generic slide decks" />
            <div className="mt-8 space-y-4">
              {[
                ["Role-specific training areas", "Product, project, business analysis, data, change, and programme management."],
                ["Customised case context", "Workshops can incorporate your delivery lifecycle, reporting cadence, and governance documentation."],
                ["Cross-team vocabulary", "Align analysts, product owners, engineers, and operators around shared templates."],
                ["Post-workshop adoption", "LMS playback, templates, and optional mentor clinics help teams embed new practices."],
              ].map(([title, text]) => <div key={title} className="rounded-3xl border border-slate-200 p-5"><h3 className="font-display font-bold text-navy">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>)}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Delivery formats" title="Flexible formats for teams across the UK and internationally" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Live virtual cohorts", "In-person workshops", "Hybrid delivery", "Bespoke team clinics"].map((format) => <div key={format} className="rounded-3xl bg-slate-50 p-5 font-semibold text-navy">{format}</div>)}
            </div>
            <div className="mt-8 rounded-3xl bg-blue-50 p-6"><h3 className="font-display text-xl font-extrabold text-navy">Typical outcomes</h3><ul className="mt-3 space-y-2 text-sm text-slate-600"><li>• Clearer requirements and delivery practices</li><li>• Shared reporting and governance vocabulary</li><li>• Practical templates teams can reuse</li><li>• A capability plan matched to business priorities</li></ul></div>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Training catalogue" title="Start from proven programme foundations" />
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{programmes.map((programme) => <ProgrammeCard key={programme.id} programme={programme} />)}</div>
        </div>
      </section>
      <section id="enquire" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Corporate enquiry" title="Request a training consultation" description="Tell us about your team, capability gaps, and preferred delivery format. We will recommend a practical training plan." />
        <div className="mt-8"><EnquiryForm type="corporate" title="corporate training" interests={["Product Management", "Project Management", "Business Analysis", "Data Analysis", "Change Management", "Programme Management", "Bespoke team programme"]} /></div>
      </section>
    </div>
  );
}
