import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const masterclasses = await prisma.masterclass.findMany({ where: { status: "open" }, include: { facilitator: true }, orderBy: [{ featured: "desc" }, { title: "asc" }] });
  return NextResponse.json({ masterclasses });
}
