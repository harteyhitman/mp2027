import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { SectionHeading } from "@/components/ui";
import { FacilitatorCard } from "@/components/cards";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Facilitators",
  description: "Meet the Mentor Partners facilitators and industry experts who lead live cohorts, clinics, and mentorship.",
};

export default async function FacilitatorsPage() {
  const facilitators = await prisma.facilitator.findMany({ orderBy: [{ featured: "desc" }, { name: "asc" }] });
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Facilitators & mentors" title="Practising industry experts guiding every cohort" description="Facilitators teach live, critique deliverables, and mentor learners into active roles. Profiles use verified placeholders until approved biographies and photographs are supplied." />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {facilitators.map((facilitator) => <FacilitatorCard key={facilitator.id} facilitator={facilitator} />)}
      </div>
    </div>
  );
}
