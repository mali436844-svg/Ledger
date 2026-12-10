import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About ${SITE_CONFIG.name} & Editorial Methodology`,
  description: `Learn how ${SITE_CONFIG.name} builds transparent, browser-private daily financial calculators, PDF invoice builders, and state LLC guides for freelancers and small businesses.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        About {SITE_CONFIG.name}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        {SITE_CONFIG.name} is an independent daily financial utility and
        editorial resource built for US freelancers, 1099 contractors,
        ecommerce sellers, and small-business founders. Our goal is simple: give
        solo operators fast, accurate daily tools—without paywalls, forced
        account sign-ups, or opaque spreadsheets.
      </p>

      <div className="mt-10 space-y-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900">
            Calculation Methodology &amp; Data Sources
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Every calculator on {SITE_CONFIG.name} uses documented public
            formulas and statutory references:
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>
              • <strong>Federal &amp; Self-Employment Taxes:</strong> Modeled
              on IRS Schedule SE (92.35% net earnings factor, 12.4% Social
              Security up to the annual wage base, 2.9% Medicare + 0.9%
              Additional Medicare), half-SE deduction, Standard Deduction, and
              Section 199A QBI rules.
            </li>
            <li>
              • <strong>State LLC Filing &amp; Annual Fees:</strong> Sourced from
              official Secretary of State and Division of Corporations fee
              schedules across 20 US states.
            </li>
            <li>
              • <strong>Privacy-First Execution:</strong> All financial inputs,
              invoice drafts, and expense ledgers execute locally inside your
              browser (<code>localStorage</code> only where you explicitly save
              drafts).
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900">
            Editorial Independence &amp; Monetization
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {SITE_CONFIG.name} is free for every visitor. To support ongoing
            hosting and annual tax-table updates, pages may display advertising
            via Google AdSense. Advertising never alters the math, ranking, or
            results inside our calculators.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900">Get in Touch</h2>
          <p className="mt-2 text-sm text-slate-600">
            Spotted a state fee update or want to suggest a new daily
            calculator? Reach our editorial team at{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-indigo-700 underline"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            or visit our{" "}
            <Link
              href="/contact"
              className="font-semibold text-indigo-700 underline"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
