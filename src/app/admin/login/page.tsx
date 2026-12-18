import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { LoginForm } from "@/components/login-form";
import { SectionHeading } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const user = await getCurrentUser();
  if (user?.role === "admin") redirect("/admin");
  return <div className="mx-auto max-w-xl px-4 py-16 sm:px-6 lg:px-8"><SectionHeading eyebrow="Administrator" title="Sign in to the CMS" description="Use an administrator account to manage content, enquiries, enrolments, and learning operations." /><div className="mt-8"><LoginForm next="/admin" helper="Administrator access only. Learners should use the LMS login page." /></div></div>;
}
