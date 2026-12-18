/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Badge, SectionHeading } from "@/components/ui";
import { TestimonialCarousel } from "@/components/testimonial-carousel";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Success Stories",
  description: "Read verified Mentor Partners learner testimonials and success stories from product, data, business analysis, and change programmes.",
};

export default async function SuccessStoriesPage() {
  const [stories, testimonials] = await Promise.all([
    prisma.successStory.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.testimonial.findMany({ orderBy: { order: "asc" } }),
  ]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Testimonials & success stories" title="Learner outcomes from real programmes" description="Verified learner feedback and detailed success stories showing how practical training translates into workplace progress." />
      <section className="mt-12 rounded-[2rem] bg-navy p-8 text-white">
        <h2 className="font-display text-2xl font-extrabold">Featured learner voices</h2>
        <div className="mt-6"><TestimonialCarousel testimonials={testimonials} /></div>
      </section>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {stories.map((story) => (
          <article key={story.id} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">{story.photoUrl ? <img src={story.photoUrl} alt={story.name} className="h-14 w-14 rounded-full object-cover" /> : <div className="grid h-14 w-14 place-items-center rounded-full bg-blue font-display font-extrabold text-white">{story.initials}</div>}<div><h3 className="font-display font-bold text-navy">{story.name}</h3><p className="text-sm text-slate-500">{story.role} · {story.programme}</p></div></div>
            <blockquote className="mt-5 flex-1 text-sm leading-7 text-slate-600">“{story.quote}”</blockquote>
            <div className="mt-5 rounded-2xl bg-slate-50 p-4"><p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Challenge</p><p className="mt-1 text-sm text-slate-700">{story.challenge}</p><p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-blue">Result</p><p className="mt-1 text-sm font-semibold text-navy">{story.result}</p></div>
            <Badge tone="green" >Outcome: {story.outcome}</Badge>
          </article>
        ))}
      </div>
    </div>
  );
}
