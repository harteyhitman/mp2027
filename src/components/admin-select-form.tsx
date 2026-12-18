"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminSelectForm({ endpoint, id, field, label, defaultValue, options }: { endpoint: string; id: string; field: string; label: string; defaultValue: string; options: string[] }) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);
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
    <div className="mt-2">
      <label className="block text-xs font-bold uppercase tracking-wide text-slate-500">{label}</label>
      <div className="mt-1 flex gap-2">
        <select value={value} onChange={(event) => setValue(event.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
          {options.map((option) => <option key={option} value={option}>{option.replace(/_/g, " ")}</option>)}
        </select>
        <button onClick={save} disabled={status === "saving"} className="shrink-0 rounded-full bg-navy px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50">{status === "saving" ? "…" : "Save"}</button>
      </div>
      {status === "saved" ? <p className="mt-1 text-xs font-semibold text-emerald-600">Saved</p> : null}
      {status === "error" ? <p className="mt-1 text-xs font-semibold text-red-600">Failed</p> : null}
    </div>
  );
}
