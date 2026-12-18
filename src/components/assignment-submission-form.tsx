"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Submission = {
  status: string;
  score: number | null;
  feedback: string | null;
  submissionText: string;
  attachmentUrl: string | null;
};

export function AssignmentSubmissionForm({ enrollmentId, assignmentId, submission }: { enrollmentId: string; assignmentId: string; submission: Submission | null }) {
  const router = useRouter();
  const [status, setStatus] = useState(submission?.status ?? "not_submitted");
  const [score, setScore] = useState(submission?.score ?? null);
  const [feedback, setFeedback] = useState(submission?.feedback ?? "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/lms/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        enrollmentId,
        assignmentId,
        submissionText: form.get("submissionText"),
        attachmentUrl: form.get("attachmentUrl") || "",
      }),
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setMessage(data.error ?? "Unable to submit assignment.");
      return;
    }
    setStatus("submitted");
    setScore(null);
    setFeedback("");
    setMessage("Submission received. A facilitator will review it shortly.");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 space-y-3">
      <label className="block text-sm font-semibold text-slate-700">
        Your submission
        <textarea required name="submissionText" rows={4} defaultValue={submission?.submissionText ?? ""} placeholder="Describe your approach, artefacts, decisions, and outcomes." className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" />
      </label>
      <label className="block text-sm font-semibold text-slate-700">
        Attachment link <span className="font-normal text-slate-400">(optional)</span>
        <input name="attachmentUrl" type="url" defaultValue={submission?.attachmentUrl ?? ""} placeholder="https://…" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" />
      </label>
      {status !== "not_submitted" ? (
        <div className="rounded-2xl bg-slate-50 p-3 text-sm">
          <p className="font-semibold text-navy">Status: {status.replace(/_/g, " ")}{score !== null ? ` · Score ${score}%` : ""}</p>
          {feedback ? <p className="mt-1 text-slate-600">Feedback: {feedback}</p> : null}
        </div>
      ) : null}
      {message ? <p className="text-sm font-semibold text-emerald-700">{message}</p> : null}
      <button disabled={loading} className="rounded-full bg-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:opacity-60">{loading ? "Submitting…" : status === "not_submitted" ? "Submit assignment" : "Resubmit assignment"}</button>
    </form>
  );
}
