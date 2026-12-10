import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Editorial Policy & Fact-Checking Standards",
  description: `How ${SITE_CONFIG.name} researches, verifies, and updates IRS tax tables, state LLC fee schedules, and daily business calculators.`,
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Editorial Policy & Verification Standards
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        {SITE_CONFIG.name} publishes financial calculators, state fee guides,
        and educational checklists used by freelancers and small-business
        operators. Because tax and entity decisions carry real financial impact,
        we follow strict sourcing, math verification, and update standards.
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            1. Primary Government & Statutory Sources
          </h2>
          <p className="mt-2">
            Tax formulas and filing fee benchmarks are compiled directly from
            primary public documentation—including IRS Publication 334 (Tax
            Guide for Small Business), IRS Schedule SE & Form 1040-ES
            instructions, and official US Secretary of State fee schedules.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            2. Automated Calculation Testing
          </h2>
          <p className="mt-2">
            Every calculation module (self-employment tax, Social Security wage
            cap stacking, QBI deduction, freelance platform markups, loan
            amortization, and Debt Snowball vs Avalanche simulation) is backed by
            automated unit tests before publication.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            3. Separation of Advertising & Editorial Content
          </h2>
          <p className="mt-2">
            Display advertisements via Google AdSense help keep all{" "}
            {SITE_CONFIG.name} tools 100% free. Ad placements are clearly
            labeled, separated from interactive calculator controls, and never
            influence our mathematical formulas or editorial recommendations.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            4. Corrections & Annual Reviews
          </h2>
          <p className="mt-2">
            We review federal tax parameters and state LLC fee tables ahead of
            each tax year and update pages whenever agencies publish revised
            statutory rates. To report a fee update or correction, please visit
            our{" "}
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
