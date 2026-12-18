import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const programmes = await prisma.programme.findMany({ where: { status: "published" }, orderBy: [{ featured: "desc" }, { title: "asc" }] });
  return NextResponse.json({ programmes });
}
