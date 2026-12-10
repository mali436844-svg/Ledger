import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use governing access to ${SITE_CONFIG.name} financial calculators, invoice templates, and educational content.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Terms of Use
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Last Updated: December 2026 · {SITE_CONFIG.name}
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            1. Acceptance of Terms
          </h2>
          <p className="mt-2">
            By accessing or using {SITE_CONFIG.name}, you agree to these Terms
            of Use. If you do not agree, please discontinue use of the website.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            2. Educational & Planning Use Only
          </h2>
          <p className="mt-2">
            All calculators, tax estimates, state fee tables, and guides are
            provided &ldquo;as is&rdquo; for general educational and planning
            purposes. While we update tax brackets and state fee schedules
            regularly, laws and agency fees change without notice. You are
            responsible for verifying final figures with the IRS, your state
            Secretary of State, or a licensed CPA/attorney.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            3. Limitation of Liability
          </h2>
          <p className="mt-2">
            To the fullest extent permitted by law, {SITE_CONFIG.name} and its
            contributors shall not be liable for any direct, indirect,
            incidental, or consequential damages resulting from tax penalties,
            business filings, pricing decisions, or data loss in browser local
            storage.
          </p>
        </section>
      </div>
    </div>
  );
}
