import type Stripe from "stripe";
import { ensureProgressForEnrollment } from "@/lib/lms";
import { prisma } from "@/lib/prisma";

export async function markEnrollmentPaid(session: Stripe.Checkout.Session) {
  const enrollmentId = session.metadata?.enrollmentId ?? session.client_reference_id;
  const reference = session.metadata?.reference ?? session.client_reference_id;
  const enrollment = await prisma.enrollment.findFirst({
    where: { OR: [{ id: enrollmentId ?? "" }, { reference: reference ?? "" }, { stripeCheckoutSessionId: session.id }] },
    include: { payments: { orderBy: { createdAt: "desc" } }, programme: true, masterclass: true },
  });
  if (!enrollment) return;

  const paymentIntentId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;
  const payment = enrollment.payments.find((item) => item.checkoutSessionId === session.id && item.status !== "paid")
    ?? enrollment.payments.find((item) => item.status === "pending")
    ?? enrollment.payments[0];

  if (payment && payment.status !== "paid") {
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: "paid",
        provider: "stripe",
        providerPaymentId: paymentIntentId,
        checkoutSessionId: session.id,
        paidAt: new Date(),
        failureReason: null,
      },
    });
  }

  const user = await prisma.user.findUnique({ where: { email: enrollment.email.toLowerCase() } });
  await prisma.enrollment.update({
    where: { id: enrollment.id },
    data: {
      status: "active",
      paidAt: new Date(),
      stripeCheckoutSessionId: session.id,
      userId: user?.id ?? enrollment.userId,
    },
  });
  if (user) await ensureProgressForEnrollment(enrollment.id, user.id);
}

export async function markEnrollmentFailed(session: Stripe.Checkout.Session) {
  const enrollment = await prisma.enrollment.findFirst({
    where: { OR: [{ stripeCheckoutSessionId: session.id }, { reference: session.client_reference_id ?? "" }] },
    include: { payments: { orderBy: { createdAt: "desc" } } },
  });
  if (!enrollment) return;
  const payment = enrollment.payments.find((item) => item.checkoutSessionId === session.id) ?? enrollment.payments[0];
  if (payment && payment.status !== "paid") {
    await prisma.payment.update({ where: { id: payment.id }, data: { status: "failed", failureReason: "Stripe checkout was not completed." } });
  }
}
