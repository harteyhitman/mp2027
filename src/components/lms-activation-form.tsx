"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LmsActivationForm({ reference, email, title }: { reference: string; email: string; title: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const response = await fetch("/api/lms/activate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, ...payload }),
    });
    const data = await response.json();
    if (!response.ok) {
      setStatus("error");
      setMessage(data.error ?? "Unable to activate LMS access.");
      return;
    }
    setStatus("success");
    router.push("/lms/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-blue/20 bg-blue-50 p-6">
      <h3 className="font-display text-xl font-extrabold text-navy">Activate your LMS account</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">Set a password for {title}. You will use this email and password to sign in to the learner portal.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-700">Enrolment reference<input readOnly value={reference} className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-100 px-3 py-2.5 font-mono text-sm text-slate-600" /></label>
        <label className="block text-sm font-semibold text-slate-700">Email<input required type="email" name="email" defaultValue={email} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" /></label>
        <label className="block text-sm font-semibold text-slate-700">Full name<input name="name" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" placeholder="Optional" /></label>
        <label className="block text-sm font-semibold text-slate-700">Create password<input required type="password" name="password" minLength={8} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" /></label>
      </div>
      {status === "error" ? <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p> : null}
      <button disabled={status === "loading"} className="mt-5 w-full rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue disabled:opacity-60">{status === "loading" ? "Activating…" : "Activate LMS access"}</button>
      <p className="mt-3 text-center text-xs text-slate-500">Already have an account? <a className="font-semibold text-blue" href="/lms/login">Sign in to LMS</a>.</p>
    </form>
  );
}
