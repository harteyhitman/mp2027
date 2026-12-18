import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const [programmes, masterclasses, facilitators, paths, resources, testimonials, stories] = await Promise.all([
    prisma.programme.findMany({ where: { status: "published" } }),
    prisma.masterclass.findMany({ where: { status: "open" }, include: { facilitator: true } }),
    prisma.facilitator.findMany(),
    prisma.learningPath.findMany(),
    prisma.resource.findMany({ where: { featured: true } }),
    prisma.testimonial.findMany({ orderBy: { order: "asc" } }),
    prisma.successStory.findMany(),
  ]);
  return NextResponse.json({ programmes, masterclasses, facilitators, paths, resources, testimonials, stories });
}
