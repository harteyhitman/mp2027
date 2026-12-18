import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getAppUrl, getStripe, stripeMinorUnitAmount } from "@/lib/stripe";
import { clientKey, rateLimit } from "@/lib/rate-limit";

const schema = z.object({ reference: z.string().min(3) });

export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, "checkout"), 10)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });

  const enrollment = await prisma.enrollment.findUnique({
    where: { reference: parsed.data.reference },
    include: { programme: true, masterclass: true, payments: { orderBy: { createdAt: "desc" } } },
  });
  if (!enrollment) return NextResponse.json({ error: "Enrolment not found." }, { status: 404 });
  if (enrollment.status === "active" || enrollment.payments.some((payment) => payment.status === "paid")) {
    return NextResponse.json({ error: "This enrolment is already paid." }, { status: 409 });
  }
  if (enrollment.amount <= 0) {
    return NextResponse.json({ error: "A confirmed fee is required before checkout. Please contact Mentor Partners." }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Payments are not configured yet. Please contact Mentor Partners." }, { status: 503 });
  }

  const title = enrollment.programme?.title ?? enrollment.masterclass?.title ?? "Mentor Partners enrolment";
  const appUrl = getAppUrl();

  try {
    if (enrollment.stripeCheckoutSessionId) {
      const existing = await stripe.checkout.sessions.retrieve(enrollment.stripeCheckoutSessionId);
      if (existing.status === "open" && existing.url) {
        return NextResponse.json({ url: existing.url });
      }
      if (existing.status === "expired") {
        await stripe.checkout.sessions.expire(existing.id).catch(() => undefined);
      }
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: enrollment.email,
      client_reference_id: enrollment.reference,
      metadata: { enrollmentId: enrollment.id, reference: enrollment.reference, kind: enrollment.kind },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: enrollment.currency.toLowerCase(),
            unit_amount: stripeMinorUnitAmount(enrollment.amount, enrollment.currency),
            product_data: {
              name: title,
              description: `Mentor Partners ${enrollment.kind} enrolment · ${enrollment.reference}`,
            },
          },
        },
      ],
      payment_intent_data: {
        receipt_email: enrollment.email,
        metadata: { enrollmentId: enrollment.id, reference: enrollment.reference },
      },
      success_url: `${appUrl}/checkout/${enrollment.reference}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/checkout/${enrollment.reference}`,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
    });

    await prisma.enrollment.update({
      where: { id: enrollment.id },
      data: { stripeCheckoutSessionId: session.id },
    });

    const pendingPayment = enrollment.payments.find((payment) => payment.status === "pending") ?? enrollment.payments[0];
    if (pendingPayment) {
      await prisma.payment.update({
        where: { id: pendingPayment.id },
        data: { provider: "stripe", checkoutSessionId: session.id, method: "card" },
      });
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout session failed", error);
    return NextResponse.json({ error: "Unable to start secure checkout. Please try again or contact support." }, { status: 500 });
  }
}
