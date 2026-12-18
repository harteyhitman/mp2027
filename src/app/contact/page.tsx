import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Mentor Partners about programmes, masterclasses, corporate training, LMS access, and payment support.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="Contact" title="Talk to the Mentor Partners team" description="Ask about programmes, masterclasses, corporate training, LMS access, or payment support." />
          <div className="mt-8 space-y-4 text-slate-600">
            <div className="rounded-3xl border border-slate-200 p-5"><p className="font-semibold text-navy">Email</p><a className="mt-1 block text-blue" href="mailto:info@mentorpartners.co.uk">info@mentorpartners.co.uk</a></div>
            <div className="rounded-3xl border border-slate-200 p-5"><p className="font-semibold text-navy">Location</p><p className="mt-1">Warrington, United Kingdom</p></div>
            <div className="rounded-3xl border border-slate-200 p-5"><p className="font-semibold text-navy">Response time</p><p className="mt-1">We aim to respond within two working days.</p></div>
          </div>
        </div>
        <EnquiryForm type="contact" title="your enquiry" interests={["Programmes", "Masterclasses", "Mentorship", "Corporate training", "LMS support", "Payment support"]} />
      </div>
    </div>
  );
}
