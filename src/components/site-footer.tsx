import Link from "next/link";
import { Logo } from "@/components/logo";

const columns = [
  {
    title: "Programmes",
    links: [
      ["Product Management", "/programmes/product-management"],
      ["Project Management", "/programmes/project-management"],
      ["Business Analysis", "/programmes/business-analysis"],
      ["Data Analysis", "/programmes/data-analysis"],
      ["Change Management", "/programmes/change-management"],
      ["Programme Management", "/programmes/programme-management"],
    ],
  },
  {
    title: "Learning",
    links: [
      ["Masterclasses", "/masterclasses"],
      ["Learning Paths", "/learning-paths"],
      ["Mentorship", "/mentorship"],
      ["Pricing & Payment", "/pricing"],
      ["Success Stories", "/success-stories"],
    ],
  },
  {
    title: "Institute",
    links: [
      ["Corporate Training", "/corporate"],
      ["Community", "/community"],
      ["Resources", "/resources"],
      ["Events & Webinars", "/resources?type=Webinar"],
      ["About Us", "/about"],
      ["Contact", "/contact"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              Mentor Partners is a Warrington-based technology and digital skills training institute helping professionals build practical workplace capability.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              {["LinkedIn", "Instagram", "Facebook", "X", "YouTube", "TikTok"].map((social) => (
                <a
                  key={social}
                  href="https://mentorpartners.co.uk/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-3 py-1.5 text-slate-300 transition hover:border-gold hover:text-gold"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">{column.title}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-slate-400 transition hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mentor Partners. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms & Conditions</Link>
            <Link href="/admin" className="hover:text-white">Admin CMS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
