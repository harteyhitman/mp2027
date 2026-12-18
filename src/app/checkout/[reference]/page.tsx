import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Badge, SectionHeading } from "@/components/ui";
import { LmsActivationForm } from "@/components/lms-activation-form";
import { StripeCheckoutButton } from "@/components/stripe-checkout-button";
import { CheckoutReturnHandler } from "@/components/checkout-return-handler";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage({ params, searchParams }: { params: Promise<{ reference: string }>; searchParams: Promise<{ session_id?: string }> }) {
  const { reference } = await params;
  const { session_id: sessionId } = await searchParams;
  const enrollment = await prisma.enrollment.findUnique({ where: { reference }, include: { programme: true, masterclass: true, payments: true } });
  if (!enrollment) notFound();
  const title = enrollment.programme?.title ?? enrollment.masterclass?.title ?? "Mentor Partners enrolment";
  const paid = enrollment.payments.some((payment) => payment.status === "paid") || enrollment.status === "active";

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Checkout" title={`Complete your enrolment for ${title}`} description="Review your enrolment details, pay securely, then activate your LMS account." />
      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-xl font-extrabold text-navy">Enrolment details</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Reference</dt><dd className="font-mono font-semibold text-navy">{enrollment.reference}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Learner</dt><dd className="font-semibold text-navy">{enrollment.learnerName}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Email</dt><dd className="font-semibold text-navy">{enrollment.email}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Cohort</dt><dd className="font-semibold text-navy">{enrollment.cohort}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Status</dt><dd><Badge tone={paid ? "green" : "amber"}>{enrollment.status}</Badge></dd></div>
          </dl>
        </div>
        <div className="space-y-6">
          <CheckoutReturnHandler reference={enrollment.reference} sessionId={sessionId} paid={paid} />
          {paid ? (
            enrollment.accessActivatedAt ? (
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900"><h2 className="font-display text-xl font-extrabold">Payment confirmed</h2><p className="mt-2 text-sm">Your LMS account is active. Sign in to access course modules, assignments, and progress tracking.</p><a href="/lms/login" className="mt-5 inline-flex rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white">Go to LMS login</a></div>
            ) : (
              <LmsActivationForm reference={enrollment.reference} email={enrollment.email} title={title} />
            )
          ) : enrollment.amount > 0 ? (
            <StripeCheckoutButton reference={enrollment.reference} amount={enrollment.amount} currency={enrollment.currency} />
          ) : (
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-amber-900"><h2 className="font-display text-xl font-extrabold">Fee confirmation pending</h2><p className="mt-2 text-sm">A confirmed tuition fee is required before checkout. Please contact Mentor Partners and we will confirm your place and payment details.</p><a href="/contact" className="mt-5 inline-flex rounded-full bg-amber-700 px-5 py-3 text-sm font-semibold text-white">Contact us</a></div>
          )}
        </div>
      </div>
    </div>
  );
}
