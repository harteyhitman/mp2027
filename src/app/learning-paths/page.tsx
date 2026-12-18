import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { asArray } from "@/lib/utils";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Learning Paths",
  description: "Follow structured Mentor Partners learning paths from foundation programmes to advanced delivery and product leadership.",
};

type Stage = { title: string; programmeSlug: string; level: string; note: string };

export default async function LearningPathsPage() {
  const paths = await prisma.learningPath.findMany({ orderBy: [{ featured: "desc" }, { title: "asc" }] });

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Structured career progression" title="Learning Paths" description="See how individual programmes combine into a coherent beginner-to-advanced progression instead of navigating courses without direction." />
      <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Pathways are illustrative recommendations and will be validated with learner outcome data before formal certification.</div>
      <div className="mt-10 space-y-8">
        {paths.map((path) => {
          const stages = asArray<Stage>(path.stages);
          return (
            <article key={path.id} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <div className="flex flex-wrap gap-2"><Badge tone="blue">{path.level}</Badge><Badge>{path.duration}</Badge>{path.featured ? <Badge tone="green">Featured</Badge> : null}</div>
                  <h2 className="mt-4 font-display text-3xl font-extrabold text-navy">{path.title}</h2>
                  <p className="mt-3 text-slate-600">{path.summary}</p>
                  <p className="mt-3 text-sm font-semibold text-slate-500">Audience: {path.audience}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {asArray<string>(path.competencies).map((competency) => <span key={competency} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{competency}</span>)}
                  </div>
                  <ButtonLink href="/contact" variant="secondary" className="mt-6">Speak to a path adviser</ButtonLink>
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-navy">Recommended sequence</h3>
                  <div className="mt-4 space-y-4">
                    {stages.map((stage, index) => (
                      <div key={stage.title} className="flex gap-4 rounded-2xl border border-slate-200 p-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue font-display font-extrabold text-white">{index + 1}</span>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2"><h4 className="font-display font-bold text-navy">{stage.title}</h4><Badge>{stage.level}</Badge></div>
                          <p className="mt-1 text-sm text-slate-600">{stage.note}</p>
                          <Link href={`/programmes/${stage.programmeSlug}`} className="mt-2 inline-block text-sm font-semibold text-blue">View programme details →</Link>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-2xl bg-blue-50 p-4">
                    <h4 className="text-sm font-bold text-navy">Expected outcomes</h4>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">{asArray<string>(path.outcomes).map((outcome) => <li key={outcome}>• {outcome}</li>)}</ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
