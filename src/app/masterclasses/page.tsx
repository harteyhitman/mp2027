import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";
import { MasterclassCard } from "@/components/cards";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Masterclasses",
  description: "Register for focused Mentor Partners masterclasses in product management, data analysis, business analysis, and programme delivery.",
};

const categories = ["All", "Product Management", "Project & Programme", "Business & Change", "Data Analysis"];

export default async function MasterclassesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const category = Array.isArray(params.category) ? params.category[0] : params.category ?? "All";

  const masterclasses = await prisma.masterclass.findMany({
    where: { status: "open", ...(category !== "All" ? { category } : {}) },
    include: { facilitator: true },
    orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Specialised masterclasses" title="Focused, practitioner-led workshops" description="Short-format live workshops designed to solve specific workplace challenges in BI storytelling, discovery, product prioritisation, and delivery." />
      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((item) => (
          <a key={item} href={`/masterclasses${item === "All" ? "" : `?category=${encodeURIComponent(item)}`}`} className={`rounded-full px-4 py-2 text-sm font-semibold ${category === item ? "bg-blue text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>{item}</a>
        ))}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {masterclasses.map((masterclass) => <MasterclassCard key={masterclass.id} masterclass={masterclass} />)}
      </div>
      <div className="mt-10 rounded-3xl bg-navy p-8 text-white">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge tone="navy">Product Management Study Pack</Badge>
            <h2 className="mt-3 font-display text-2xl font-extrabold">A structured path through product mastery</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">Five published masterclasses and one upcoming session covering the full product lifecycle.</p>
          </div>
          <ButtonLink href="/contact" variant="white">Ask about the study pack</ButtonLink>
        </div>
      </div>
    </div>
  );
}
