import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Financial, Tax & Legal Disclaimer",
  description: `Important disclaimer regarding educational tax calculators, LLC fee guides, and business financing tools on ${SITE_CONFIG.name}.`,
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Financial, Tax & Legal Disclaimer
      </h1>
      <div className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-xs">
        <p>
          <strong>Not Professional Advice:</strong> {SITE_CONFIG.name} is not a
          CPA firm, law firm, tax preparer, or registered financial advisor. The
          calculators, side-hustle benchmarks, state LLC fee guides, and
          articles published on this site are strictly for informational and
          educational planning.
        </p>
        <p>
          <strong>Tax & Filing Accuracy:</strong> Federal and state tax laws,
          standard mileage rates, Social Security wage bases, and state LLC
          filing fees change annually. Our 1099 and S-Corp estimators use
          simplified models and cannot account for every credit, itemized
          deduction, AMT rule, or local municipal tax.
        </p>
        <p>
          <strong>Consult a Licensed Professional:</strong> Before making
          irreversible tax elections (such as IRS Form 2553 S-Corp status),
          forming a legal entity, or signing commercial loan agreements, consult
          a qualified CPA or business attorney licensed in your jurisdiction.
        </p>
      </div>
    </div>
  );
}
