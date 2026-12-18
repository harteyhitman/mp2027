import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Badge, ButtonLink } from "@/components/ui";
import { EnrolForm } from "@/components/enrol-form";
import { formatMoney } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const masterclass = await prisma.masterclass.findUnique({ where: { slug } });
  if (!masterclass) return { title: "Masterclass not found" };
  return {
    title: masterclass.title,
    description: masterclass.summary,
  };
}

export default async function MasterclassDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const masterclass = await prisma.masterclass.findUnique({ where: { slug }, include: { facilitator: true, programme: true } });
  if (!masterclass) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link href="/masterclasses" className="text-sm font-semibold text-blue hover:text-navy">← Back to masterclasses</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="flex flex-wrap gap-2"><Badge tone="navy">{masterclass.category}</Badge><Badge tone="green">{masterclass.status}</Badge><Badge>{masterclass.duration}</Badge></div>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">{masterclass.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{masterclass.summary}</p>
          {masterclass.imageUrl ? (
            <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={masterclass.imageUrl} alt={masterclass.title} className="h-56 w-full object-cover sm:h-72" />
            </div>
          ) : null}
          <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-xl font-extrabold text-navy">About this clinic</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{masterclass.description}</p>
          </section>
          <section className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5"><p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Schedule</p><p className="mt-2 font-semibold text-navy">{masterclass.dateLabel}</p><p className="text-sm text-slate-600">{masterclass.timeLabel}</p></div>
            <div className="rounded-3xl bg-slate-50 p-5"><p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Delivery</p><p className="mt-2 font-semibold text-navy">{masterclass.format}</p><p className="text-sm text-slate-600">{masterclass.level} level</p></div>
          </section>
          {masterclass.facilitator ? (
            <section className="mt-8 flex gap-5 rounded-3xl border border-slate-200 p-6">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-navy font-display text-xl font-extrabold text-white">{masterclass.facilitator.initials}</div>
              <div>
                <h2 className="font-display text-lg font-extrabold text-navy">{masterclass.facilitator.name}</h2>
                <p className="text-sm font-semibold text-blue">{masterclass.facilitator.title}</p>
                <Link href={`/facilitators/${masterclass.facilitator.slug}`} className="mt-2 inline-block text-sm font-semibold text-blue">View profile →</Link>
              </div>
            </section>
          ) : null}
          {masterclass.programme ? <p className="mt-6 text-sm text-slate-600">Part of the <Link className="font-semibold text-blue" href={`/programmes/${masterclass.programme.slug}`}>{masterclass.programme.title}</Link> pathway.</p> : null}
        </div>
        <aside id="register" className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Registration</p>
            <p className="mt-2 font-display text-2xl font-extrabold text-navy">{formatMoney(masterclass.priceAmount, masterclass.currency)}</p>
            <p className="mt-2 text-sm text-slate-500">{masterclass.priceLabel}</p>
            <ButtonLink href="#register" className="mt-5 w-full">Reserve place</ButtonLink>
          </div>
          <EnrolForm kind="masterclass" slug={masterclass.slug} title={masterclass.title} cohorts={[masterclass.dateLabel]} />
        </aside>
      </div>
    </div>
  );
}
