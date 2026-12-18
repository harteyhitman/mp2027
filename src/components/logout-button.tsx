"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton({ next = "/" }: { next?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  async function logout() {
    setLoading(true);
    await fetch("/api/lms/logout", { method: "POST" });
    router.push(next);
    router.refresh();
  }
  return <button onClick={logout} disabled={loading} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-navy hover:border-blue hover:text-blue disabled:opacity-60">{loading ? "Signing out…" : "Sign out"}</button>;
}
