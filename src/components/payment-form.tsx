"use client";

import { useState } from "react";

export function PaymentForm({ reference, amount, currency }: { reference: string; amount: number; currency: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function pay() {
    setStatus("loading");
    const response = await fetch("/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, method: "card" }),
    });
    const data = await response.json();
    if (!response.ok) {
      setStatus("error");
      setMessage(data.error ?? "Payment failed");
      return;
    }
    setStatus("success");
    setMessage(`Payment ${data.payment.reference} confirmed.`);
  }

  if (status === "success") {
    return <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900"><h3 className="font-display text-xl font-extrabold">Payment confirmed</h3><p className="mt-2 text-sm">{message} Your enrolment is now active and LMS access is available after signing in.</p></div>;
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="font-display text-xl font-extrabold text-navy">Secure checkout prototype</h3>
      <p className="mt-2 text-sm text-slate-600">This simulated checkout records a payment intent and confirmation. Replace the endpoint with the approved payment gateway before production.</p>
      <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm">
        <div className="flex justify-between"><span>Enrolment</span><span className="font-mono">{reference}</span></div>
        <div className="mt-2 flex justify-between font-semibold"><span>Total</span><span>{amount ? `${amount} ${currency}` : "Pending confirmation"}</span></div>
      </div>
      {status === "error" ? <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p> : null}
      <button onClick={pay} disabled={status === "loading"} className="mt-5 w-full rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue disabled:opacity-60">{status === "loading" ? "Processing…" : "Pay now"}</button>
    </div>
  );
}
