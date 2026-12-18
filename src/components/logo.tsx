import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-3" aria-label="Mentor Partners home">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue to-navy text-white shadow-lg shadow-blue/20">
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M8 24V8l8 8 8-8v16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="8" r="3" fill="currentColor" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-lg font-extrabold tracking-tight text-navy">
          Mentor <span className="text-blue">Partners</span>
        </span>
      )}
    </Link>
  );
}
