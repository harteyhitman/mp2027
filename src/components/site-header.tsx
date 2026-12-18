"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const primaryLinks = [
  { href: "/programmes", label: "Programmes" },
  { href: "/masterclasses", label: "Masterclasses" },
  { href: "/learning-paths", label: "Learning Paths" },
  { href: "/corporate", label: "Corporate" },
  { href: "/resources", label: "Resources" },
  { href: "/community", label: "Community" },
];

const desktopLinks = [
  { href: "/masterclasses", label: "Masterclasses" },
  { href: "/learning-paths", label: "Learning Paths" },
  { href: "/corporate", label: "Corporate" },
  { href: "/resources", label: "Resources" },
];

const secondaryLinks = [
  { href: "/community", label: "Community" },
  { href: "/mentorship", label: "Mentorship" },
  { href: "/pricing", label: "Pricing & Payment" },
  { href: "/facilitators", label: "Facilitators" },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/about", label: "About" },
];

const programmeLinks = [
  { href: "/programmes/product-management", label: "Product Management" },
  { href: "/programmes/project-management", label: "Project Management" },
  { href: "/programmes/business-analysis", label: "Business Analysis" },
  { href: "/programmes/data-analysis", label: "Data Analysis" },
  { href: "/programmes/change-management", label: "Change Management" },
  { href: "/programmes/programme-management", label: "Programme Management" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [programmesOpen, setProgrammesOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const moreActive = secondaryLinks.some((link) => isActive(link.href));
  const navLinkClass = (href: string) =>
    `whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold transition ${isActive(href) ? "bg-blue text-white shadow-md shadow-blue/25" : "text-slate-700 hover:bg-slate-100 hover:text-navy"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden min-w-0 items-center gap-0.5 xl:flex" aria-label="Primary navigation">
          <div
            className="relative"
            onMouseEnter={() => setProgrammesOpen(true)}
            onMouseLeave={() => setProgrammesOpen(false)}
            onFocus={() => setProgrammesOpen(true)}
            onBlur={() => setProgrammesOpen(false)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setProgrammesOpen(false);
            }}
          >
            <Link
              href="/programmes"
              aria-haspopup="true"
              aria-expanded={programmesOpen}
              aria-current={isActive("/programmes") ? "page" : undefined}
              className={navLinkClass("/programmes")}
            >
              Programmes
            </Link>
            {programmesOpen ? (
              <div className="absolute left-0 top-full w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                {programmeLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setProgrammesOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block rounded-xl px-3 py-2 text-sm font-medium transition ${isActive(link.href) ? "bg-blue font-semibold text-white" : "text-slate-700 hover:bg-blue-50 hover:text-blue"}`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link href="/programmes" onClick={() => setProgrammesOpen(false)} className="mt-1 block rounded-xl bg-blue-50 px-3 py-2 text-sm font-semibold text-blue">
                  View all programmes
                </Link>
              </div>
            ) : null}
          </div>
          {desktopLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={navLinkClass(link.href)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" aria-current={isActive("/contact") ? "page" : undefined} className={navLinkClass("/contact")}>
            Contact
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
            onFocus={() => setMoreOpen(true)}
            onBlur={() => setMoreOpen(false)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setMoreOpen(false);
            }}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={moreOpen}
              className={`whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold transition ${moreActive ? "bg-blue text-white shadow-md shadow-blue/25" : "text-slate-700 hover:bg-slate-100 hover:text-navy"}`}
            >
              More
            </button>
            {moreOpen ? (
              <div className="absolute right-0 top-full w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                {secondaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMoreOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block rounded-xl px-3 py-2 text-sm font-medium transition ${isActive(link.href) ? "bg-blue font-semibold text-white" : "text-slate-700 hover:bg-blue-50 hover:text-blue"}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <Link href="/lms/login" className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-100">
            Login to LMS
          </Link>
          <Link href="/programmes" className="rounded-full bg-blue px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue/20 transition hover:bg-blue-600">
            Enrol Now
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 xl:hidden"
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="space-y-1.5">
            <span className={`block h-0.5 w-5 bg-navy transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-navy transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-navy transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 xl:hidden">
          <div className="grid gap-1">
            {[...primaryLinks, { href: "/mentorship", label: "Mentorship" }, { href: "/about", label: "About Us" }, { href: "/contact", label: "Contact" }, { href: "/pricing", label: "Pricing & Payment" }, { href: "/facilitators", label: "Facilitators" }, { href: "/success-stories", label: "Success Stories" }].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive(link.href) ? "bg-blue text-white" : "text-slate-700 hover:bg-slate-100"}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 grid gap-2">
              <Link href="/lms/login" onClick={() => setOpen(false)} className="rounded-full border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-navy">
                Login to LMS
              </Link>
              <Link href="/programmes" onClick={() => setOpen(false)} className="rounded-full bg-blue px-4 py-2.5 text-center text-sm font-semibold text-white">
                Enrol Now
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
