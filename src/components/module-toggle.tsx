"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ModuleToggle({ enrollmentId, itemType, itemId, completed, label }: { enrollmentId: string; itemType: "module" | "masterclass"; itemId: string; completed: boolean; label: string }) {
  const router = useRouter();
  const [isCompleted, setIsCompleted] = useState(completed);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function toggle() {
    setLoading(true);
    setMessage("");
    const response = await fetch("/api/lms/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enrollmentId, itemType, itemId, completed: !isCompleted }),
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setMessage(data.error ?? "Unable to update progress.");
      return;
    }
    setIsCompleted(!isCompleted);
    if (data.certificate) setMessage("Certificate issued — view it in My enrolments.");
    router.refresh();
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={toggle}
        disabled={loading}
        className={`rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-50 ${isCompleted ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-blue text-white hover:bg-blue-600"}`}
      >
        {loading ? "Saving…" : isCompleted ? "Completed" : label}
      </button>
      {message ? <p className="max-w-[180px] text-right text-[11px] font-semibold text-emerald-700">{message}</p> : null}
    </div>
  );
}
