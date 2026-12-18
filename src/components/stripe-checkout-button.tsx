"use client";

import { useState } from "react";

export function StripeCheckoutButton({ reference, amount, currency }: { reference: string; amount: number; currency: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function startCheckout() {
    setLoading(true);
    setError("");
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference }),
    });
    const data = await response.json();
    if (!response.ok || !data.url) {
      setLoading(false);
      setError(data.error ?? "Unable to start checkout.");
      return;
    }
    window.location.href = data.url;
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="font-display text-xl font-extrabold text-navy">Secure checkout</h3>
      <p className="mt-2 text-sm text-slate-600">Payments are processed by Stripe. You will be redirected to the secure Stripe checkout page to complete payment.</p>
      <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm">
        <div className="flex justify-between"><span>Enrolment</span><span className="font-mono">{reference}</span></div>
        <div className="mt-2 flex justify-between font-semibold"><span>Total</span><span>{amount ? new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount) : "Pending confirmation"}</span></div>
      </div>
      {error ? <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
      <button onClick={startCheckout} disabled={loading} className="mt-5 w-full rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue disabled:opacity-60">
        {loading ? "Redirecting to Stripe…" : "Continue to secure payment"}
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">Card details are entered on Stripe and are never stored by Mentor Partners.</p>
    </div>
  );
}
