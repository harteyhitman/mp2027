"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm({ next = "/lms/dashboard", helper }: { next?: string; helper?: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/lms/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.error ?? "Login failed");
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
      <label className="block text-sm font-semibold text-slate-700">Email<input required type="email" name="email" autoComplete="email" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" /></label>
      <label className="mt-4 block text-sm font-semibold text-slate-700">Password<input required type="password" name="password" autoComplete="current-password" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" /></label>
      {error ? <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
      <button disabled={loading} className="mt-5 w-full rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:opacity-60">{loading ? "Signing in…" : "Sign in to LMS"}</button>
      <p className="mt-4 text-xs leading-5 text-slate-500">{helper ?? "New learner? Activate access from your payment confirmation page after enrolment."}</p>
    </form>
  );
}
