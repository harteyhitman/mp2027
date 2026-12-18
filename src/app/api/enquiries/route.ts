import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { clientKey, rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  type: z.enum(["contact", "corporate", "mentorship", "enrolment_note"]),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().default(""),
  company: z.string().optional().default(""),
  teamSize: z.string().optional().default(""),
  interest: z.string().optional().default(""),
  message: z.string().min(5),
});

export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, "enquiries"), 5)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }
  const enquiry = await prisma.enquiry.create({
    data: { ...parsed.data, email: parsed.data.email.toLowerCase() },
  });
  return NextResponse.json({ enquiry }, { status: 201 });
}
