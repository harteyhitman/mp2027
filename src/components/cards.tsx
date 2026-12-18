import Link from "next/link";
import type { Facilitator, Masterclass, Programme } from "@/generated/prisma/client";
import { Badge, ButtonLink } from "@/components/ui";
import { formatMoney } from "@/lib/utils";

export function VisualPanel({ tone = "blue", label, className = "", src }: { tone?: string; label?: string; className?: string; src?: string | null }) {
  return (
    <div className={`tone-${tone} pattern-grid relative overflow-hidden ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label ?? ""} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <>
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute bottom-6 left-6 h-24 w-24 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm" />
          <svg viewBox="0 0 220 140" className="absolute bottom-4 right-4 h-28 w-44 text-white/80" fill="none" aria-hidden="true">
            <rect x="18" y="24" width="120" height="82" rx="14" stroke="currentColor" strokeWidth="3" />
            <path d="M38 52h70M38 68h48M38 84h60" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <circle cx="164" cy="42" r="18" stroke="currentColor" strokeWidth="3" />
            <path d="M154 42l7 7 14-14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </>
      )}
      {label ? <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">{label}</span> : null}
    </div>
  );
}

export function ProgrammeCard({ programme }: { programme: Programme }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue/10">
      <VisualPanel tone={programme.imageTone} label={programme.category} className="h-44" src={programme.imageUrl} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue">{programme.level}</Badge>
          <Badge>{programme.duration}</Badge>
        </div>
        <h3 className="mt-4 font-display text-xl font-extrabold text-navy">{programme.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{programme.summary}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="text-sm font-semibold text-slate-500">{programme.priceLabel}</span>
          <div className="flex gap-2">
            <Link href={`/programmes/${programme.slug}`} className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-navy transition hover:border-blue hover:text-blue">
              Details
            </Link>
            <ButtonLink href={`/programmes/${programme.slug}#enrol`} className="px-4 py-2 text-xs">
              Enrol
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}

export function MasterclassCard({ masterclass }: { masterclass: Masterclass & { facilitator?: Facilitator | null } }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue/10">
      {masterclass.imageUrl ? (
        <div className="relative -mx-6 -mt-6 mb-5 overflow-hidden rounded-t-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={masterclass.imageUrl} alt={masterclass.title} className="h-40 w-full object-cover" />
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="navy">{masterclass.category}</Badge>
        <Badge tone="green">{masterclass.status}</Badge>
      </div>
      <h3 className="mt-4 font-display text-xl font-extrabold text-navy">{masterclass.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{masterclass.summary}</p>
      <dl className="mt-5 grid gap-3 text-sm">
        <div><dt className="font-semibold text-slate-500">Facilitator</dt><dd className="text-ink">{masterclass.facilitator?.name ?? "Lead facilitator"}</dd></div>
        <div><dt className="font-semibold text-slate-500">Schedule</dt><dd className="text-ink">{masterclass.dateLabel} · {masterclass.timeLabel}</dd></div>
        <div><dt className="font-semibold text-slate-500">Duration</dt><dd className="text-ink">{masterclass.duration} · {masterclass.format}</dd></div>
        <div><dt className="font-semibold text-slate-500">Price</dt><dd className="text-ink">{formatMoney(masterclass.priceAmount, masterclass.currency)}</dd></div>
      </dl>
      <div className="mt-auto flex gap-2 pt-6">
        <Link href={`/masterclasses/${masterclass.slug}`} className="flex-1 rounded-full border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-navy transition hover:border-blue hover:text-blue">
          Details
        </Link>
        <Link href={`/masterclasses/${masterclass.slug}#register`} className="flex-1 rounded-full bg-blue px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-600">
          Register
        </Link>
      </div>
    </article>
  );
}

export function FacilitatorCard({ facilitator }: { facilitator: Facilitator }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      {facilitator.photoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={facilitator.photoUrl} alt={facilitator.name} className="h-24 w-24 rounded-3xl object-cover shadow-sm" />
      ) : (
        <div className={`grid h-24 w-24 place-items-center rounded-3xl tone-${facilitator.photoTone} font-display text-2xl font-extrabold text-white`}>
          {facilitator.initials}
        </div>
      )}
      <h3 className="mt-5 font-display text-xl font-extrabold text-navy">{facilitator.name}</h3>
      <p className="text-sm font-semibold text-blue">{facilitator.title}</p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">{facilitator.organization}</p>
      <p className="mt-4 line-clamp-4 text-sm leading-6 text-slate-600">{facilitator.bio}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {(Array.isArray(facilitator.expertise) ? facilitator.expertise : []).slice(0, 3).map((item) => (
          <span key={String(item)} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{String(item)}</span>
        ))}
      </div>
      <Link href={`/facilitators/${facilitator.slug}`} className="mt-5 inline-flex text-sm font-semibold text-blue hover:text-navy">
        View facilitator profile →
      </Link>
    </article>
  );
}
