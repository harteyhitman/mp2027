"use client";

import { useState } from "react";

export function EnquiryForm({ type, title, interests = [] }: { type: string; title: string; interests?: string[] }) {
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, ...Object.fromEntries(form.entries()) }),
    });
    const data = await response.json();
    if (!response.ok) {
      setStatus("error");
      setMessage(data.error ?? "Unable to submit enquiry.");
      return;
    }
    setStatus("success");
    event.currentTarget.reset();
  }

  if (status === "success") {
    return <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900"><h3 className="font-display text-xl font-extrabold">Enquiry received</h3><p className="mt-2 text-sm">Our team will follow up about {title.toLowerCase()}.</p></div>;
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-700">Name<input required name="name" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" /></label>
        <label className="block text-sm font-semibold text-slate-700">Email<input required type="email" name="email" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" /></label>
        <label className="block text-sm font-semibold text-slate-700">Phone<input name="phone" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" /></label>
        {type === "corporate" ? (
          <>
            <label className="block text-sm font-semibold text-slate-700">Company<input required name="company" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" /></label>
            <label className="block text-sm font-semibold text-slate-700">Team size<select name="teamSize" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"><option>1–10</option><option>11–50</option><option>51–200</option><option>200+</option></select></label>
          </>
        ) : null}
        <label className="block text-sm font-semibold text-slate-700 sm:col-span-2">Area of interest<select name="interest" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"><option value="">Select an option</option>{interests.map((interest) => <option key={interest}>{interest}</option>)}</select></label>
      </div>
      <label className="mt-4 block text-sm font-semibold text-slate-700">Message<textarea required name="message" rows={5} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" /></label>
      {status === "error" ? <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p> : null}
      <button disabled={status === "loading"} className="mt-5 w-full rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:opacity-60">{status === "loading" ? "Sending…" : "Submit enquiry"}</button>
    </form>
  );
}
