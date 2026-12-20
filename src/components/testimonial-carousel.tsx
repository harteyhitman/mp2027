"use client";

import { useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/generated/prisma/client";

const SPEED_PX_PER_SECOND = 22;

export function TestimonialCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const items = [...testimonials, ...testimonials];

  useEffect(() => {
    if (paused || testimonials.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      const half = viewport.scrollWidth / 2;
      viewport.scrollLeft += SPEED_PX_PER_SECOND * delta;
      if (viewport.scrollLeft >= half) viewport.scrollLeft -= half;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, testimonials.length]);

  function scroll(direction: number) {
    viewportRef.current?.scrollBy({ left: direction * 340, behavior: "smooth" });
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous testimonial" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10">←</button>
        <button type="button" onClick={() => scroll(1)} aria-label="Next testimonial" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10">→</button>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play carousel" : "Pause carousel"} className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/10">
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div
        ref={viewportRef}
        className={`flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${paused ? "snap-x snap-mandatory cursor-grab active:cursor-grabbing" : "snap-none"}`}
      >
        {items.map((testimonial, index) => (
          <figure key={`${testimonial.id}-${index}`} className="w-[86%] shrink-0 snap-start rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur sm:w-[420px]">
            <div className="flex items-center gap-4">
              {testimonial.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={testimonial.photoUrl} alt={testimonial.name} className="h-12 w-12 rounded-full object-cover" />
              ) : (
                <div className="grid h-12 w-12 place-items-center rounded-full bg-gold font-display font-extrabold text-navy">{testimonial.initials}</div>
              )}
              <div>
                <figcaption className="font-semibold text-white">{testimonial.name}</figcaption>
                <p className="text-xs text-slate-300">{testimonial.role} · {testimonial.programme}</p>
              </div>
            </div>
            <blockquote className="mt-5 text-sm leading-6 text-slate-100">“{testimonial.quote}”</blockquote>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold">{testimonial.outcome}</p>
          </figure>
        ))}
      </div>
    </div>
  );
}
