import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "https://mentorpartners.co.uk";
  const staticRoutes = [
    "",
    "/programmes",
    "/masterclasses",
    "/facilitators",
    "/learning-paths",
    "/corporate",
    "/mentorship",
    "/resources",
    "/success-stories",
    "/community",
    "/pricing",
    "/contact",
    "/about",
    "/privacy",
    "/terms",
  ].map((path) => ({ url: `${base}${path}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.7 }));

  const [programmes, masterclasses, facilitators, resources] = await Promise.all([
    prisma.programme.findMany({ where: { status: "published" }, select: { slug: true, updatedAt: true } }),
    prisma.masterclass.findMany({ where: { status: "open" }, select: { slug: true, updatedAt: true } }),
    prisma.facilitator.findMany({ select: { slug: true, updatedAt: true } }),
    prisma.resource.findMany({ select: { slug: true, publishedAt: true } }),
  ]);

  return [
    ...staticRoutes,
    ...programmes.map((p) => ({ url: `${base}/programmes/${p.slug}`, lastModified: p.updatedAt, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...masterclasses.map((m) => ({ url: `${base}/masterclasses/${m.slug}`, lastModified: m.updatedAt, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...facilitators.map((f) => ({ url: `${base}/facilitators/${f.slug}`, lastModified: f.updatedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...resources.map((r) => ({ url: `${base}/resources/${r.slug}`, lastModified: r.publishedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
