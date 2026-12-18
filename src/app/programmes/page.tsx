import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";
import { ProgrammeCard } from "@/components/cards";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Explore Mentor Partners programmes in product management, project management, business analysis, data analysis, and change management.",
};

const categories = ["Product Management", "Project & Programme", "Business & Change", "Data Analysis"];
const levels = ["Beginner", "Intermediate", "Advanced"];

function value(input: string | string[] | undefined) {
  return Array.isArray(input) ? input[0] ?? "" : input ?? "";
}

export default async function ProgrammesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const q = value(params.q).trim();
  const category = value(params.category);
  const level = value(params.level);

  const programmes = await prisma.programme.findMany({
    where: {
      status: "published",
      ...(q ? { OR: [{ title: { contains: q, mode: "insensitive" as const } }, { summary: { contains: q, mode: "insensitive" as const } }, { category: { contains: q, mode: "insensitive" as const } }] } : {}),
      ...(category ? { category } : {}),
      ...(level ? { level } : {}),
    },
    orderBy: [{ featured: "desc" }, { title: "asc" }],
  });

  const href = (next: Record<string, string>) => {
    const merged = { q, category, level, ...next };
    const search = new URLSearchParams(Object.entries(merged).filter(([, v]) => v)).toString();
    return `/programmes${search ? `?${search}` : ""}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Programme catalogue" title="Practical IT, data, product, and delivery programmes" description="Explore structured cohort tracks and focused specialisations designed around real workplace deliverables." />

      <div className="mt-10 rounded-[2rem] border border-blue/15 bg-gradient-to-br from-blue-50 to-white p-6 dark:border-blue-900/40 dark:from-blue-950/60 dark:to-slate-900">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge tone="blue">Featured programme category · 5 published + 1 upcoming</Badge>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-navy">Product Management Study Pack</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">A practical collection of Product Management masterclasses covering discovery, launch readiness, adoption, AI, and fintech.</p>
          </div>
          <ButtonLink href="/masterclasses">Open Study Pack</ButtonLink>
        </div>
      </div>

      <form className="mt-10 grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-[1fr_auto_auto_auto]" action="/programmes" method="get">
        <input name="q" defaultValue={q} placeholder="Search programmes" className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" />
        <select name="category" defaultValue={category} className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm">
          <option value="">All categories</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select name="level" defaultValue={level} className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm">
          <option value="">All levels</option>
          {levels.map((item) => <option key={item}>{item}</option>)}
        </select>
        <button className="rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-blue">Search</button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold text-slate-500">Quick filters:</span>
        <Link href={href({ category: "", level: "" })} className="rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white">All</Link>
        {categories.map((item) => <Link key={item} href={href({ category: item })} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${category === item ? "bg-blue text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>{item}</Link>)}
        <span className="mx-1 h-4 w-px bg-slate-300" />
        {levels.map((item) => <Link key={item} href={href({ level: item })} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${level === item ? "bg-blue text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>{item}</Link>)}
      </div>

      <p className="mt-6 text-sm text-slate-500">Showing {programmes.length} programme{programmes.length === 1 ? "" : "s"}</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {programmes.map((programme) => <ProgrammeCard key={programme.id} programme={programme} />)}
      </div>
      {programmes.length === 0 ? <div className="mt-10 rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500">No programmes match those filters.</div> : null}
    </div>
  );
}
