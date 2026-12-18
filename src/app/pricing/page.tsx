import type { Metadata } from "next";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pricing & Payment",
  description: "Review Mentor Partners programme and masterclass pricing, payment options, enrolment steps, and checkout support.",
};

export default async function PricingPage() {
  const [programmes, masterclasses] = await Promise.all([
    prisma.programme.findMany({ where: { status: "published" }, orderBy: { title: "asc" } }),
    prisma.masterclass.findMany({ where: { status: "open" }, orderBy: { title: "asc" } }),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Pricing & payment" title="Transparent tuition structure and payment readiness" description="Mentor Partners does not publish invented tuition amounts. Official GBP, NGN, and USD cohort fees will replace placeholder labels once approved by finance leadership." />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <Badge tone="blue">Full career tracks · 3–16 weeks · 100% online</Badge>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-navy">Professional training programmes</h2>
          <p className="mt-3 text-slate-600">Comprehensive cohort programmes combining live instruction, templates, mentorship, and assessed projects.</p>
          <ul className="mt-6 space-y-3 text-sm text-slate-600">
            {["Live facilitator-led classes and clinics", "Downloadable templates and workbooks", "Individual feedback on practical tasks", "Continuous LMS access and recordings", "Certificate of completion after assessment"].map((item) => <li key={item} className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-blue" />{item}</li>)}
          </ul>
          <div className="mt-8 space-y-3">
            {programmes.map((programme) => <div key={programme.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm"><span className="font-semibold text-navy">{programme.title}</span><span className="text-slate-500">{programme.priceLabel}</span></div>)}
          </div>
          <ButtonLink href="/programmes" className="mt-8">Enrolment options</ButtonLink>
        </section>
        <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <Badge tone="green">Intensive workshops · 2–3 hours</Badge>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-navy">Specialised masterclasses</h2>
          <p className="mt-3 text-slate-600">Focused, practical clinics targeting a specific workplace skill.</p>
          <ul className="mt-6 space-y-3 text-sm text-slate-600">
            {["Live interactive practitioner workshop and Q&A", "Focused downloadable checklist or toolkit", "Post-session resource access", "No full programme enrolment required"].map((item) => <li key={item} className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-mint" />{item}</li>)}
          </ul>
          <div className="mt-8 space-y-3">
            {masterclasses.map((masterclass) => <div key={masterclass.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm"><span className="font-semibold text-navy">{masterclass.title}</span><span className="text-slate-500">{formatMoney(masterclass.priceAmount, masterclass.currency)}</span></div>)}
          </div>
          <ButtonLink href="/masterclasses" variant="secondary" className="mt-8">Browse masterclasses</ButtonLink>
        </section>
      </div>
      <section className="mt-10 rounded-[2rem] bg-navy p-8 text-white">
        <h2 className="font-display text-2xl font-extrabold">Payment support</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">Checkout will support approved local and international payment methods, payment confirmation, receipts, and payment-status visibility. Contact us for invoicing, sponsorship, or corporate payment discussions.</p>
        <ButtonLink href="/contact" variant="white" className="mt-6">Contact payment support</ButtonLink>
      </section>
    </div>
  );
}
