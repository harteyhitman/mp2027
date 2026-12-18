import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Community",
  description: "Join the Mentor Partners learner and alumni community for events, mentorship, networking, and continuing professional development.",
};

export default async function CommunityPage() {
  const [events, testimonials] = await Promise.all([
    prisma.eventItem.findMany({ where: { published: true }, orderBy: { createdAt: "asc" } }),
    prisma.testimonial.count(),
  ]);
  return (
    <div>
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <Badge tone="navy">Community network</Badge>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Keep growing after the cohort ends</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">The Mentor Partners community connects learners, alumni, facilitators, and partner organisations through events, mentorship, peer discussion, and continuing professional development.</p>
            <div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="/lms/login" variant="white">Enter learner community</ButtonLink><ButtonLink href="/contact" variant="outline" className="border-white/30 bg-transparent text-white hover:border-white">Join as a partner</ButtonLink></div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/community.svg" alt="Mentor Partners community network" className="h-64 w-full object-cover sm:h-80" />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="Why belong" title="Professional momentum beyond the certificate" description="Community is where learners compare workplace experiences, find mentors, discover opportunities, and stay accountable to their development goals." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Learner and alumni engagement", "Networking with practitioners", "Facilitator Q&A clinics", "Career opportunity sharing"].map((item) => <div key={item} className="rounded-3xl border border-slate-200 p-5 font-semibold text-navy">{item}</div>)}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Upcoming gatherings" title="Events that keep the network active" />
            <div className="mt-8 space-y-4">
              {events.map((event) => <div key={event.id} className="flex flex-col gap-3 rounded-3xl border border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="font-display font-bold text-navy">{event.title}</h3><p className="text-sm text-slate-500">{event.dateLabel} · {event.location}</p></div><Link href="/contact" className="text-sm font-semibold text-blue">Register interest →</Link></div>)}
            </div>
            <div className="mt-8 rounded-3xl bg-blue-50 p-6 text-center"><p className="font-display text-3xl font-extrabold text-blue">{testimonials}</p><p className="mt-1 text-sm font-semibold text-slate-600">learner voices already shaping the community</p></div>
          </div>
        </div>
      </section>
    </div>
  );
}
