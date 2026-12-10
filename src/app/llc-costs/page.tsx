import type { Metadata } from "next";
import Link from "next/link";
import { STATE_LLC_DATA } from "@/lib/data/llc-states";
import { SITE_CONFIG } from "@/lib/site-config";
import { formatCurrencyExact } from "@/lib/format";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { LlcDirectoryClient } from "@/components/LlcDirectoryClient";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "LLC Filing Fees & Annual Report Costs by State (2026 Comparison)",
  description:
    "Compare exact 2026 LLC formation fees, ongoing annual report costs, 3-year DIY totals, and processing speeds across 20 top US states.",
  alternates: { canonical: "/llc-costs" },
};

export default function LlcCostsIndexPage() {
  const lowestFiling = Math.min(...STATE_LLC_DATA.map((s) => s.filingFee));
  const highestAnnual = Math.max(
    ...STATE_LLC_DATA.map((s) => s.annualReportFee)
  );
  const zeroAnnualCount = STATE_LLC_DATA.filter(
    (s) => s.annualReportFee === 0
  ).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "LLC Costs by State", url: `${SITE_CONFIG.url}/llc-costs` },
        ])}
      />
      <ToolPageHero
        eyebrow="2026 State Formation Fee Directory"
        title="LLC Filing Fees & 3-Year Costs by State"
        description="Compare initial formation fees, ongoing renewals, and cumulative 3-year DIY totals across 20 US states before registering your startup or side hustle."
        icon="llc"
        color="emerald"
        visualId="llc-formation"
      />
      <div className="mb-2">
        <Link
          href="/tools/llc-cost-calculator"
          className="inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-700"
        >
          Open Interactive LLC &amp; S-Corp Calculator →
        </Link>
      </div>

      {/* Crisp Numeric KPI Summary Strip */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
          <p className="text-xs font-bold text-emerald-800 uppercase">
            Lowest Filing Fee
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
            {formatCurrencyExact(lowestFiling)}
          </p>
          <p className="mt-1 text-xs text-emerald-800">
            Arizona, Colorado &amp; Michigan
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold text-slate-500 uppercase">
            Zero-Annual-Fee States
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
            {zeroAnnualCount} States
          </p>
          <p className="mt-1 text-xs text-slate-500">
            $0.00 annual report (AZ, OH, TX*)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold text-slate-500 uppercase">
            Highest Annual Fee
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
            {formatCurrencyExact(highestAnnual)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            California minimum franchise tax
          </p>
        </div>
      </div>

      <LlcDirectoryClient states={STATE_LLC_DATA} />

      <AdSlot slotId="llc-index-bottom" format="horizontal" />
    </div>
  );
}
