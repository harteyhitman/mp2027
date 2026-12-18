import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the Mentor Partners privacy policy for website enquiries, enrolments, learner records, and payment processing.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading title="Privacy Policy" />
      <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-white p-8 text-sm leading-7 text-slate-600">
        <p>Mentor Partners collects only the information needed to respond to enquiries, process enrolments, deliver courses through our learning management system, and issue certificates of completion.</p>
        <p>Payments are processed by Stripe. Card details are entered on Stripe-hosted pages and are never stored on our servers. We retain enrolment, payment status, and learning progress records for the duration of your programme and as required for certification, accounting, and legal obligations.</p>
        <p>We do not sell personal data. Data may be shared with facilitators delivering your programme and with service providers who process it on our behalf under appropriate agreements.</p>
        <p>For privacy questions or data-subject requests, contact info@mentorpartners.co.uk.</p>
      </div>
    </div>
  );
}
