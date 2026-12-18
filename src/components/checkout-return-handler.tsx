"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function CheckoutReturnHandler({ reference, sessionId, paid }: { reference: string; sessionId?: string; paid: boolean }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (paid || !sessionId) return;
    let cancelled = false;
    async function verify() {
      const response = await fetch("/api/checkout/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference, sessionId }),
      });
      const data = await response.json();
      if (cancelled) return;
      if (data.paid) {
        router.refresh();
      } else {
        setMessage(data.message ?? "Confirming your payment with Stripe…");
        window.setTimeout(() => router.refresh(), 2500);
      }
    }
    verify();
    return () => {
      cancelled = true;
    };
  }, [paid, reference, router, sessionId]);

  if (paid || !sessionId) return null;
  return <div className="rounded-3xl border border-blue/20 bg-blue-50 p-5 text-sm text-blue-900"><span className="font-semibold">Confirming payment…</span> {message}</div>;
}
