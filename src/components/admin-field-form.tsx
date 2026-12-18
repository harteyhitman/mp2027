"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminFieldForm({ endpoint, id, field, label, defaultValue, multiline = false }: { endpoint: string; id: string; field: string; label: string; defaultValue: string | number; multiline?: boolean }) {
  const router = useRouter();
  const [value, setValue] = useState(String(defaultValue));
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  async function save() {
    setStatus("saving");
    const response = await fetch(endpoint, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, [field]: value }),
    });
    setStatus(response.ok ? "saved" : "error");
    if (response.ok) router.refresh();
  }

  return (
    <div className="mt-3">
      <label className="block text-xs font-bold uppercase tracking-wide text-slate-500">{label}</label>
      {multiline ? (
        <textarea value={value} onChange={(event) => setValue(event.target.value)} rows={3} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
      ) : (
        <input value={value} onChange={(event) => setValue(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
      )}
      <div className="mt-2 flex items-center gap-3">
        <button onClick={save} disabled={status === "saving"} className="rounded-full bg-navy px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50">{status === "saving" ? "Saving…" : "Save"}</button>
        {status === "saved" ? <span className="text-xs font-semibold text-emerald-600">Saved</span> : null}
        {status === "error" ? <span className="text-xs font-semibold text-red-600">Failed</span> : null}
      </div>
    </div>
  );
}
