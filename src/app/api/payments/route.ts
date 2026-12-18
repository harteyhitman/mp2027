import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { ensureProgressForEnrollment } from "@/lib/lms";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  reference: z.string().min(3),
  method: z.string().optional().default("invoice"),
});

export async function POST(request: Request) {
  const admin = await requireUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin access required." }, { status: 403 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid payment request." }, { status: 400 });

  const enrollment = await prisma.enrollment.findUnique({
    where: { reference: parsed.data.reference },
    include: { payments: { orderBy: { createdAt: "desc" } } },
  });
  if (!enrollment) return NextResponse.json({ error: "Enrolment not found." }, { status: 404 });
  if (enrollment.status === "active" || enrollment.payments.some((payment) => payment.status === "paid")) {
    return NextResponse.json({ error: "This enrolment is already paid." }, { status: 409 });
  }

  const payment = enrollment.payments.find((item) => item.status === "pending") ?? enrollment.payments[0];
  if (payment) {
    await prisma.payment.update({
      where: { id: payment.id },
      data: { status: "paid", provider: "manual", method: parsed.data.method, paidAt: new Date(), failureReason: null },
    });
  }

  const user = await prisma.user.findUnique({ where: { email: enrollment.email.toLowerCase() } });
  await prisma.enrollment.update({
    where: { id: enrollment.id },
    data: { status: "active", paidAt: new Date(), userId: user?.id ?? enrollment.userId },
  });
  if (user) await ensureProgressForEnrollment(enrollment.id, user.id);

  return NextResponse.json({ ok: true, enrollment: { reference: enrollment.reference, status: "active" } });
}
