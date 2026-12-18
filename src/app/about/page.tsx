import type { Metadata } from "next";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Mentor Partners",
  description: "Learn about Mentor Partners' practical technology training philosophy, Warrington base, programmes, facilitators, and workplace-first approach.",
};

export default async function AboutPage() {
  const [programmes, facilitators] = await Promise.all([prisma.programme.count(), prisma.facilitator.count()]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-4xl"><Badge tone="blue">About Mentor Partners</Badge><h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-6xl">A practical skills institute for modern technology and delivery teams</h1><p className="mt-6 text-lg leading-8 text-slate-600">Mentor Partners helps professionals turn knowledge into workplace capability through structured cohorts, live facilitation, applied projects, and ongoing mentorship.</p></div>
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/about.svg" alt="Mentor Partners training philosophy" className="h-64 w-full object-cover sm:h-80" />
        </div>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">{[[String(programmes), "Programmes"], [String(facilitators), "Facilitators"], ["Warrington", "UK base"]].map(([value, label]) => <div key={label} className="rounded-3xl bg-navy p-8 text-center text-white"><p className="font-display text-4xl font-extrabold text-gold">{value}</p><p className="mt-2 font-semibold">{label}</p></div>)}</div>
      <div className="mt-16 grid gap-10 lg:grid-cols-2">
        <div><SectionHeading title="Our philosophy" /><p className="mt-4 text-slate-600">We believe the best learning happens when theory is immediately applied. Every programme is designed around workplace artefacts, facilitator critique, and measurable outcomes.</p></div>
        <div><SectionHeading title="How we work" /><ul className="mt-4 space-y-3 text-slate-600"><li>• Cohort-based learning with live facilitation</li><li>• Templates and assessments built for real work</li><li>• LMS support for recordings and resources</li><li>• Corporate programmes tailored to team needs</li></ul><ButtonLink href="/contact" className="mt-6">Contact the institute</ButtonLink></div>
      </div>
    </div>
  );
}
