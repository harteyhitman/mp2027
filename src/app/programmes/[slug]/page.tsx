import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { asArray } from "@/lib/utils";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";
import { EnrolForm } from "@/components/enrol-form";
import { VisualPanel } from "@/components/cards";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const programme = await prisma.programme.findUnique({ where: { slug } });
  if (!programme) return { title: "Programme not found" };
  return {
    title: programme.title,
    description: programme.summary,
  };
}

function List({ title, items }: { title: string; items: Prisma.JsonValue }) {
  const values = asArray<string>(items);
  if (!values.length) return null;
  return (
    <div>
      <h3 className="font-display text-lg font-extrabold text-navy">{title}</h3>
      <ul className="mt-3 space-y-2">
        {values.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProgrammeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programme = await prisma.programme.findUnique({ where: { slug } });
  if (!programme) notFound();

  return (
    <div>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div>
            <Link href="/programmes" className="text-sm font-semibold text-blue hover:text-navy">← Back to programmes</Link>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge tone="blue">{programme.category}</Badge>
              <Badge>{programme.level}</Badge>
              <Badge tone="green">{programme.duration}</Badge>
              <Badge tone="navy">{programme.format}</Badge>
            </div>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">{programme.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{programme.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="#enrol">Enrol now</ButtonLink>
              <ButtonLink href="/learning-paths" variant="outline">View learning paths</ButtonLink>
            </div>
          </div>
          <VisualPanel tone={programme.imageTone} label={programme.category} className="min-h-[320px] rounded-[2rem]" src={programme.imageUrl} />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
        <div className="space-y-10">
          <section>
            <SectionHeading title="Programme overview" />
            <p className="mt-4 text-base leading-8 text-slate-600">{programme.overview}</p>
          </section>
          <section className="rounded-3xl bg-blue-50 p-6">
            <h2 className="font-display text-xl font-extrabold text-navy">Who this programme is for</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{programme.audience}</p>
          </section>
          <section>
            <SectionHeading title="Learning objectives" />
            <List title="" items={programme.objectives} />
          </section>
          <section>
            <SectionHeading title="Curriculum" />
            <List title="" items={programme.modules} />
          </section>
          <section className="grid gap-8 md:grid-cols-2">
            <List title="Skills you will develop" items={programme.skills} />
            <List title="Workplace deliverables" items={programme.deliverables} />
          </section>
          <section className="rounded-3xl border border-slate-200 p-6">
            <h2 className="font-display text-xl font-extrabold text-navy">Schedule and format</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{programme.schedule}. Learning combines live sessions, guided practice, facilitator feedback, and LMS access to recordings and templates.</p>
          </section>
        </div>

        <aside id="enrol" className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Tuition</p>
            <p className="mt-2 font-display text-2xl font-extrabold text-navy">{programme.priceLabel}</p>
            <p className="mt-2 text-sm text-slate-500">Official cohort fees will be published here once approved.</p>
          </div>
          <EnrolForm kind="programme" slug={programme.slug} title={programme.title} />
        </aside>
      </section>
    </div>
  );
}
