import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-3" aria-label="Mentor Partners home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/favicon/android-chrome-192x192.png" alt="" className="h-10 w-10 rounded-xl shadow-lg shadow-blue/20" />
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-lg font-extrabold tracking-tight text-navy">
            Mentor <span className="text-blue">Partners</span>
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">The upskilling marketplace</span>
        </span>
      )}
    </Link>
  );
}
