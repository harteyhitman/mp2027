"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type EnrolFormProps = {
  kind: "programme" | "masterclass";
  slug: string;
  title: string;
  cohorts?: string[];
};

export function EnrolForm({ kind, slug, title, cohorts = ["January 2027", "February 2027", "March 2027"] }: EnrolFormProps) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    const response = await fetch("/api/enrolments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, slug, ...payload }),
    });
    const data = await response.json();

    if (!response.ok) {
      setStatus("error");
      setMessage(data.error ?? "Unable to submit enrolment.");
      return;
    }

    setStatus("success");
    setReference(data.enrollment.reference);
    router.refresh();
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6">
        <h3 className="font-display text-xl font-extrabold text-emerald-900">Enrolment request received</h3>
        <p className="mt-2 text-sm leading-6 text-emerald-800">
          Reference <span className="font-mono font-bold">{reference}</span> has been created for {title}. Continue to payment to activate your place.
        </p>
        <a href={`/checkout/${reference}`} className="mt-5 inline-flex rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
          Continue to payment
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-700">
          Full name
          <input required name="learnerName" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Email
          <input required type="email" name="email" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Phone
          <input name="phone" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" placeholder="Optional" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Preferred cohort
          <select name="cohort" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20">
            {cohorts.map((cohort) => <option key={cohort}>{cohort}</option>)}
          </select>
        </label>
      </div>
      <label className="mt-4 block text-sm font-semibold text-slate-700">
        Anything we should know?
        <textarea name="notes" rows={3} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" />
      </label>
      {status === "error" ? <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p> : null}
      <button disabled={status === "loading"} className="mt-5 w-full rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:opacity-60">
        {status === "loading" ? "Submitting…" : "Request enrolment"}
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">Official fees are pending confirmation. No payment is taken until checkout.</p>
    </form>
  );
}
