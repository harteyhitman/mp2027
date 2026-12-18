import { NextResponse } from "next/server";
import { z } from "zod";
import { markEnrollmentPaid } from "@/lib/payment-fulfilment";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";

const schema = z.object({
  reference: z.string().min(3),
  sessionId: z.string().optional(),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid verification request." }, { status: 400 });

  const enrollment = await prisma.enrollment.findUnique({
    where: { reference: parsed.data.reference },
    include: { payments: true },
  });
  if (!enrollment) return NextResponse.json({ error: "Enrolment not found." }, { status: 404 });
  if (enrollment.status === "active" || enrollment.payments.some((payment) => payment.status === "paid")) {
    return NextResponse.json({ paid: true });
  }

  const sessionId = parsed.data.sessionId ?? enrollment.stripeCheckoutSessionId;
  const stripe = getStripe();
  if (!stripe || !sessionId) {
    return NextResponse.json({ paid: false, message: "Payment confirmation is still pending." });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status === "paid" || session.status === "complete") {
      await markEnrollmentPaid(session);
      return NextResponse.json({ paid: true });
    }
    return NextResponse.json({ paid: false, message: "Payment has not completed yet." });
  } catch {
    return NextResponse.json({ paid: false, message: "Unable to verify payment status." }, { status: 502 });
  }
}
