import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { asArray } from "@/lib/utils";
import { Badge, SectionHeading } from "@/components/ui";
import { MasterclassCard } from "@/components/cards";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const facilitator = await prisma.facilitator.findUnique({ where: { slug } });
  if (!facilitator) return { title: "Facilitator not found" };
  return {
    title: facilitator.name,
    description: facilitator.bio,
  };
}

export default async function FacilitatorDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const facilitator = await prisma.facilitator.findUnique({ where: { slug } });
  if (!facilitator) notFound();
  const masterclasses = await prisma.masterclass.findMany({ where: { facilitatorId: facilitator.id }, include: { facilitator: true } });
  const programmes = await prisma.programme.findMany({ where: { status: "published" } });
  const linked = programmes.filter((programme) => (asArray<string>(facilitator.programmes).includes(programme.title)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link href="/facilitators" className="text-sm font-semibold text-blue hover:text-navy">← Back to facilitators</Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2rem] bg-navy p-8 text-white">
          {facilitator.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={facilitator.photoUrl} alt={facilitator.name} className="h-28 w-28 rounded-3xl object-cover" />
          ) : (
            <div className="grid h-28 w-28 place-items-center rounded-3xl bg-white/10 font-display text-4xl font-extrabold">{facilitator.initials}</div>
          )}
          <h1 className="mt-6 font-display text-4xl font-extrabold">{facilitator.name}</h1>
          <p className="mt-2 text-lg font-semibold text-gold">{facilitator.title}</p>
          <p className="text-sm text-slate-300">{facilitator.organization}</p>
          <div className="mt-6 flex flex-wrap gap-2">{asArray<string>(facilitator.expertise).map((item) => <Badge key={item} tone="navy">{item}</Badge>)}</div>
        </div>
        <div>
          <SectionHeading title="Professional biography" />
          <p className="mt-4 text-base leading-8 text-slate-600">{facilitator.bio}</p>
          <h2 className="mt-10 font-display text-2xl font-extrabold text-navy">Programmes facilitated</h2>
          <div className="mt-4 flex flex-wrap gap-2">{asArray<string>(facilitator.programmes).map((item) => <span key={item} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">{item}</span>)}</div>
          {linked.length ? <div className="mt-6 grid gap-3 sm:grid-cols-2">{linked.map((programme) => <Link key={programme.id} href={`/programmes/${programme.slug}`} className="rounded-2xl border border-slate-200 p-4 text-sm font-semibold text-navy hover:border-blue hover:text-blue">{programme.title} →</Link>)}</div> : null}
          {masterclasses.length ? <><h2 className="mt-10 font-display text-2xl font-extrabold text-navy">Masterclasses</h2><div className="mt-4 grid gap-4">{masterclasses.map((masterclass) => <MasterclassCard key={masterclass.id} masterclass={masterclass} />)}</div></> : null}
        </div>
      </div>
    </div>
  );
}
