"use client";

import { useState } from "react";

export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="font-semibold text-navy">{item.question}</span>
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-lg transition ${open ? "rotate-45 border-blue bg-blue text-white" : "border-slate-300 text-slate-500"}`}>+</span>
            </button>
            {open ? <div className="px-5 pb-5 text-sm leading-6 text-slate-600">{item.answer}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
