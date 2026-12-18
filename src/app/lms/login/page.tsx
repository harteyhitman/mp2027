import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { LoginForm } from "@/components/login-form";
import { SectionHeading } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Learner Login",
  robots: { index: false, follow: false },
};

export default async function LmsLoginPage() {
  const user = await getCurrentUser();
  if (user) redirect("/lms/dashboard");
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div>
        <SectionHeading eyebrow="Learner portal" title="Access your programmes, resources, and progress" description="Sign in to view enrolled courses, session recordings, assignments, announcements, and completion records." />
        <div className="mt-8 rounded-3xl bg-navy p-6 text-white"><h2 className="font-display text-xl font-extrabold">What is inside</h2><ul className="mt-4 space-y-2 text-sm text-slate-300"><li>• Enrolled programmes and schedules</li><li>• LMS modules and downloadable templates</li><li>• Assignments and learning progress</li><li>• Announcements and facilitator updates</li></ul></div>
      </div>
      <LoginForm />
    </div>
  );
}
