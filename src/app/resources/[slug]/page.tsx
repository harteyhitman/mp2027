import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const resource = await prisma.resource.findUnique({ where: { slug } });
  if (!resource) return { title: "Resource not found" };
  return {
    title: resource.title,
    description: resource.excerpt,
  };
}

export default async function ResourceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = await prisma.resource.findUnique({ where: { slug } });
  if (!resource) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Link href="/resources" className="text-sm font-semibold text-blue hover:text-navy">← Back to resources</Link>
      <div className="mt-6 flex flex-wrap gap-2"><Badge tone="blue">{resource.type}</Badge><Badge>{resource.category}</Badge></div>
      <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy">{resource.title}</h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">{resource.excerpt}</p>
      <div className="prose mt-8 max-w-none rounded-3xl border border-slate-200 bg-white p-8 text-slate-700">
        <p className="text-base leading-8">{resource.content}</p>
        <p className="mt-6 text-sm text-slate-500">Published {resource.publishedAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.</p>
      </div>
      <div className="mt-8 flex gap-3"><Link href="/programmes" className="rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600">Explore programmes</Link><Link href="/contact" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-navy">Request the full guide</Link></div>
    </article>
  );
}
