import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge, SectionHeading } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resources & Events",
  description: "Explore Mentor Partners guides, templates, assessments, webinars, articles, and upcoming learning events.",
};

const filters = ["All", "Guide", "Template", "Assessment", "Webinar", "Article"];

export default async function ResourcesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const typeParam = Array.isArray(params.type) ? params.type[0] : params.type ?? "All";
  const q = Array.isArray(params.q) ? params.q[0] : params.q ?? "";
  const resources = await prisma.resource.findMany({
    where: {
      ...(typeParam !== "All" ? { type: typeParam } : {}),
      ...(q ? { OR: [{ title: { contains: q } }, { excerpt: { contains: q } }, { category: { contains: q } }] } : {}),
    },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
  });
  const events = await prisma.eventItem.findMany({ where: { published: true }, orderBy: { createdAt: "asc" } });

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Resources & events" title="Professional insights, tools, and live learning moments" description="Find guides, templates, assessments, webinars, and event announcements in one place." />
      <form className="mt-8 flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row" action="/resources" method="get">
        <input name="q" defaultValue={q} placeholder="Search resources" className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" />
        <select name="type" defaultValue={typeParam} className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"><option>All</option>{filters.slice(1).map((item) => <option key={item}>{item}</option>)}</select>
        <button className="rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-blue">Filter</button>
      </form>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => (
          <Link key={resource.id} href={`/resources/${resource.slug}`} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center gap-2"><Badge tone="blue">{resource.type}</Badge><Badge>{resource.category}</Badge></div>
            <h2 className="mt-4 font-display text-xl font-extrabold text-navy group-hover:text-blue">{resource.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{resource.excerpt}</p>
            <span className="mt-5 inline-block text-sm font-semibold text-blue">Read resource →</span>
          </Link>
        ))}
      </div>
      <section className="mt-16">
        <SectionHeading eyebrow="Upcoming events" title="Webinars, clinics, and community sessions" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {events.map((event) => (
            <div key={event.id} className="rounded-3xl border border-slate-200 bg-white p-6">
              <Badge tone="navy">{event.type}</Badge>
              <h3 className="mt-4 font-display text-xl font-extrabold text-navy">{event.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{event.dateLabel} · {event.location}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{event.description}</p>
              <Link href="/contact" className="mt-5 inline-block text-sm font-semibold text-blue">{event.ctaLabel} →</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
