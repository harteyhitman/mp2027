import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { reference } from "@/lib/utils";
import { clientKey, rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  kind: z.enum(["programme", "masterclass"]),
  slug: z.string().min(2),
  learnerName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().default(""),
  cohort: z.string().optional().default("Flexible"),
  notes: z.string().optional().default(""),
});

export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, "enrolments"), 10)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the enrolment form and try again." }, { status: 400 });
  }

  const { kind, slug, learnerName, email, phone, cohort, notes } = parsed.data;
  const item = kind === "programme"
    ? await prisma.programme.findUnique({ where: { slug } })
    : await prisma.masterclass.findUnique({ where: { slug } });

  if (!item) return NextResponse.json({ error: "Programme or masterclass not found." }, { status: 404 });

  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  const enrolmentRef = reference("MP");
  const paymentRef = reference("PAY");

  const enrollment = await prisma.enrollment.create({
    data: {
      reference: enrolmentRef,
      kind,
      programmeId: kind === "programme" ? item.id : null,
      masterclassId: kind === "masterclass" ? item.id : null,
      userId: user?.id ?? null,
      learnerName,
      email: email.toLowerCase(),
      phone,
      cohort,
      amount: item.priceAmount,
      currency: item.currency,
      status: "pending_payment",
      payments: {
        create: {
          reference: paymentRef,
          amount: item.priceAmount,
          currency: item.currency,
          status: "pending",
        },
      },
    },
    include: { programme: true, masterclass: true, payments: true },
  });

  if (notes) {
    await prisma.enquiry.create({
      data: {
        type: "enrolment_note",
        name: learnerName,
        email: email.toLowerCase(),
        phone,
        interest: item.title,
        message: notes,
      },
    });
  }

  return NextResponse.json({ enrollment }, { status: 201 });
}
