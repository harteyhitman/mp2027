"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function StatusToggle({ endpoint, id, field, value, label, activeLabel = "Published", inactiveLabel = "Draft" }: { endpoint: string; id: string; field: string; value: boolean; label: string; activeLabel?: string; inactiveLabel?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    await fetch(endpoint, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, [field]: !value }),
    });
    setLoading(false);
    router.refresh();
  }

  return (
    <button onClick={toggle} disabled={loading} className={`rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-50 ${value ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
      {label}: {value ? activeLabel : inactiveLabel}
    </button>
  );
}
