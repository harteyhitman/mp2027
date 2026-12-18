import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Review the Mentor Partners terms and conditions for programmes, masterclasses, enrolment, payments, and LMS access.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading title="Terms & Conditions" />
      <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-white p-8 text-sm leading-7 text-slate-600">
        <p>Programme availability, schedules, fees, and enrolment terms are subject to confirmation by Mentor Partners before payment.</p>
        <p>Payments are processed securely by Stripe. Enrolment is confirmed once payment is verified, at which point LMS access is activated for the learner account associated with the enrolment email.</p>
        <p>Certificates of completion are issued to learners who meet the published programme requirements. Refunds are handled in line with the refund policy communicated at the point of sale.</p>
        <p>LMS access is provided to enrolled learners for learning materials, progress tracking, assignments, and facilitator support.</p>
      </div>
    </div>
  );
}
