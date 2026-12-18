import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowLink, Badge, ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { FacilitatorCard, MasterclassCard, ProgrammeCard } from "@/components/cards";
import { FaqList } from "@/components/faq";
import { TestimonialCarousel } from "@/components/testimonial-carousel";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mentor Partners | Practical Tech & Digital Skills Training",
  description: "Mentor Partners offers workplace-first training programmes, masterclasses, mentorship, and a native LMS for product, data, business analysis, project, and change management careers.",
};

const faqs = [
  { question: "What training programmes does Mentor Partners offer?", answer: "Mentor Partners offers practical programmes across product management, project and programme management, business analysis, data analysis, and change management, plus focused masterclasses and mentorship." },
  { question: "Do I need prior industry experience before enrolling?", answer: "Many programmes are designed for early-career and transitioning professionals. Advanced tracks such as Programme Management are best suited to learners with delivery experience." },
  { question: "How are live sessions, mentorship, and practical work delivered?", answer: "Programmes combine live instructor-led sessions, guided labs, workplace templates, facilitator feedback, and LMS access to recordings and resources." },
  { question: "How do programme fees and payment options work?", answer: "Programme and masterclass fees are confirmed at enrolment. Checkout is handled securely by Stripe, and payment confirmation activates your LMS access automatically." },
  { question: "Can I attend a standalone masterclass without joining a full programme?", answer: "Yes. Masterclasses are designed as focused standalone clinics and do not require enrolment in a full programme." },
  { question: "Do graduates receive a certificate upon completion?", answer: "Learners who complete assessments and programme requirements receive a Mentor Partners certificate of completion." },
  { question: "How do I access the Learning Management System?", answer: "After enrolment is activated, sign in at the LMS login page using your learner account to access sessions, resources, assignments, and progress." },
];

export default async function HomePage() {
  const [programmes, masterclasses, facilitators, paths, testimonials, resources, events] = await Promise.all([
    prisma.programme.findMany({ where: { status: "published", featured: true }, orderBy: { createdAt: "asc" }, take: 6 }),
    prisma.masterclass.findMany({ where: { status: "open" }, include: { facilitator: true }, orderBy: { createdAt: "asc" }, take: 4 }),
    prisma.facilitator.findMany({ where: { featured: true }, orderBy: { createdAt: "asc" }, take: 4 }),
    prisma.learningPath.findMany({ where: { featured: true }, orderBy: { createdAt: "asc" }, take: 3 }),
    prisma.testimonial.findMany({ orderBy: { order: "asc" } }),
    prisma.resource.count(),
    prisma.eventItem.count({ where: { published: true } }),
  ]);

  return (
    <div>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pattern-grid absolute inset-0 opacity-60" />
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue/30 blur-3xl" />
        <div className="absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div>
            <Badge tone="navy">Warrington, United Kingdom · Technology & Digital Skills Institute</Badge>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Practical technology training built for <span className="text-gold">real workplace execution</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Mentor Partners equips emerging, transitioning, and corporate professionals with hands-on IT, data, product, and business change programmes led by active industry facilitators.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/programmes" variant="white">Explore Programmes</ButtonLink>
              <ButtonLink href="/masterclasses" variant="gold">Browse masterclasses</ButtonLink>
              <Link href="/lms/login" className="inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold text-slate-200 transition hover:text-white">Login to LMS →</Link>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm">
              <div><p className="font-display text-2xl font-extrabold text-white">3–16</p><p className="text-slate-400">Weeks</p></div>
              <div><p className="font-display text-2xl font-extrabold text-white">Live + LMS</p><p className="text-slate-400">Guided sessions</p></div>
              <div><p className="font-display text-2xl font-extrabold text-white">100%</p><p className="text-slate-400">Online cohorts</p></div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Live cohort</p>
                  <h2 className="mt-1 font-display text-xl font-extrabold">Product Management</h2>
                </div>
                <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-bold text-emerald-200">LIVE</span>
              </div>
              <div className="mt-5 space-y-3">
                {["Customer discovery clinic", "Outcome roadmapping lab", "Launch readiness review"].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-gold text-xs font-extrabold text-navy">{index + 1}</span>
                    <span className="text-sm font-medium text-white">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs text-slate-300">
                <div className="rounded-2xl bg-white/10 p-3"><p className="font-bold text-white">16</p>Weeks</div>
                <div className="rounded-2xl bg-white/10 p-3"><p className="font-bold text-white">5</p>Modules</div>
                <div className="rounded-2xl bg-white/10 p-3"><p className="font-bold text-white">100%</p>Online</div>
              </div>
            </div>
            <div className="absolute -bottom-8 left-6 hidden rounded-2xl border border-white/15 bg-white px-5 py-4 text-navy shadow-2xl sm:block">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Learner outcome</p>
              <p className="mt-1 max-w-[220px] text-sm font-semibold">Portfolio-ready deliverables, not passive slides.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Eyebrow>Institutional credibility</Eyebrow>
              <p className="font-display text-xl font-extrabold text-navy">A verified UK training institute with practical industry mentorship</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Accreditation slot", "Corporate partner", "Industry body", "Academic link"].map((item) => (
                <Badge key={item}>{item} · pending verification</Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Why Mentor Partners" title="Closing the gap between certification theory and day-one competence" description="Employers expect digital professionals to step into live teams ready to gather requirements, query data, manage delivery risks, or support product execution." />
            <ArrowLink href="/about">Read our training philosophy</ArrowLink>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["01", "Applied workplace deliverables", "Every programme centres on real artifacts—SQL reporting packs, BRDs, RAID registers, product roadmaps, and incident runbooks."],
              ["02", "Ready-to-use industry templates", "Learners receive structured documentation templates and project trackers designed for immediate workplace execution."],
              ["03", "Direct facilitator mentorship", "Practising facilitators critique submitted work, explain trade-offs, and coach learners through live clinics."],
              ["04", "Ongoing on-the-job support", "Mentorship plans, career tracking, and LMS access sustain momentum after the cohort ends."],
            ].map(([number, title, text]) => (
              <div key={number} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="font-mono text-sm font-bold text-blue">{number}</span>
                <h3 className="mt-3 font-display text-lg font-extrabold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Featured programmes" title="Industry-focused training programmes" description="Structured cohort tracks designed around real workplace deliverables, facilitator feedback, and industry templates." />
            <ButtonLink href="/programmes" variant="secondary">View all programmes</ButtonLink>
          </div>

          <div className="mt-10 rounded-[2rem] border border-blue/15 bg-gradient-to-br from-blue-50 to-white p-6 sm:p-8 dark:border-blue-900/40 dark:from-blue-950/60 dark:to-slate-900">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <Badge tone="blue">Product Management Study Pack · 5 masterclasses + 1 upcoming</Badge>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">Product Management Study Pack</h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">A collection of practical, industry-focused Product Management masterclasses designed to develop the competencies required to understand, develop, launch, manage and grow successful products.</p>
                <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">3 weeks · 6 classes · 2 classes per week · 2–3 hours per class</p>
              </div>
              <ButtonLink href="/masterclasses">Explore study pack</ButtonLink>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {["Understanding Product Management", "Product Development and Launch Readiness", "Product Adoption and Customer Retention", "AI for Product Managers", "Fintech Product Management", "To be announced"].map((item, index) => (
                <Link key={item} href="/masterclasses" className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-navy transition hover:border-blue hover:text-blue">
                  <span><span className="mr-3 font-mono text-xs text-slate-400">0{index + 1}</span>{item}</span>
                  <span className="text-blue transition group-hover:translate-x-1">→</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {programmes.map((programme) => <ProgrammeCard key={programme.id} programme={programme} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="How learning works" title="A six-stage progression from enrolment to workplace execution" align="center" />
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {[
            "Select a programme", "Learn from facilitators", "Practical exercises", "Projects & assessments", "Feedback", "Apply skills",
          ].map((step, index) => (
            <div key={step} className="rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-blue text-sm font-extrabold text-white">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-sm font-bold text-navy">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Learning paths" title="A structured route from foundation to leadership" description="Combine programmes into a logical progression matched to your target role." />
          <ButtonLink href="/learning-paths" variant="secondary">Explore learning paths</ButtonLink>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {paths.map((path) => (
            <Link key={path.id} href="/learning-paths" className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue hover:shadow-xl">
              <div className="flex flex-wrap gap-2"><Badge tone="blue">{path.level}</Badge><Badge>{path.duration}</Badge></div>
              <h3 className="mt-4 font-display text-xl font-extrabold text-navy group-hover:text-blue">{path.title}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{path.summary}</p>
              <span className="mt-5 inline-block text-sm font-semibold text-blue">View pathway →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-navy py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <Eyebrow>The learning experience</Eyebrow>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Built around live practice, real tooling, and peer collaboration</h2>
              <p className="mt-4 text-slate-300">Rather than passive video libraries alone, every cohort is structured around interactive studio sessions and applied problem-solving.</p>
              <ArrowLink href="/programmes">Explore programme formats</ArrowLink>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Instructor-led sessions", "Practical workshops", "Real case studies", "Industry tools", "Collaborative labs", "Portfolio projects",
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                  <span className="h-2 w-10 rounded-full bg-gold" />
                  <h3 className="mt-4 font-display font-bold">{item}</h3>
                  <p className="mt-1 text-sm text-slate-300">Guided by practising facilitators.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Facilitators" title="Practising industry experts guiding every cohort" description="Live instruction, deliverable critique, and mentorship from professionals with applied workplace experience." />
          <ButtonLink href="/facilitators" variant="secondary">Meet all facilitators</ButtonLink>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilitators.map((facilitator) => <FacilitatorCard key={facilitator.id} facilitator={facilitator} />)}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Featured masterclasses" title="Focused, practitioner-led workshops" description="Short-format live workshops designed to solve specific workplace challenges in data, discovery, product prioritisation, and delivery." />
            <ButtonLink href="/masterclasses" variant="secondary">View all masterclasses</ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {masterclasses.map((masterclass) => <MasterclassCard key={masterclass.id} masterclass={masterclass} />)}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow>Learner outcomes</Eyebrow>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">What changes after the cohort</h2>
            </div>
            <Link href="/success-stories" className="text-sm font-semibold text-gold hover:text-white">View all success stories →</Link>
          </div>
          <div className="mt-10">
            <TestimonialCarousel testimonials={testimonials} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-4 rounded-[2rem] bg-blue-50 p-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["6+", "Structured programmes"],
            ["5+", "Practising facilitators"],
            [String(resources), "Learning resources"],
            [String(events), "Upcoming events"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-3xl bg-white p-6 text-center shadow-sm">
              <p className="font-display text-4xl font-extrabold text-blue">{value}</p>
              <p className="mt-2 text-sm font-semibold text-slate-600">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="Final step" title="Ready to build capability that shows up at work?" description="Explore programmes, register for a focused masterclass, speak to an adviser, or discuss corporate training for your team." />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/programmes">Explore programmes</ButtonLink>
              <ButtonLink href="/masterclasses" variant="secondary">Register for a masterclass</ButtonLink>
              <ButtonLink href="/contact" variant="outline">Speak to an adviser</ButtonLink>
              <ButtonLink href="/corporate" variant="outline">Corporate training</ButtonLink>
            </div>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>
    </div>
  );
}
