import type { Metadata } from "next";
import Link from "next/link";
import { SIDE_HUSTLE_NICHES } from "@/lib/data/side-hustles";
import { SITE_CONFIG } from "@/lib/site-config";
import { formatCurrencyWhole } from "@/lib/format";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "24 Side-Hustle Startup Costs & Monthly Profit Benchmarks (2026)",
  description:
    "Compare realistic startup costs, monthly earnings potential, gross margins, and break-even timelines across 24 low-barrier side hustles.",
  alternates: { canonical: "/side-hustles" },
};

export default function SideHustlesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "Side Hustles", url: `${SITE_CONFIG.url}/side-hustles` },
        ])}
      />

      <ToolPageHero
        eyebrow="2026 Side-Hustle Economics Directory"
        title="24 Side-Hustle Startup Costs & Profit Models"
        description="Pick any business model below to inspect realistic startup capital, key tools, tax/insurance notes, and run custom profit projections."
        icon="hustle"
        color="amber"
        visualId="startup-runway"
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SIDE_HUSTLE_NICHES.map((niche) => (
          <Link
            key={niche.slug}
            href={`/side-hustles/${niche.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-indigo-500 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {niche.category}
                </span>
                <span className="text-xs font-semibold text-indigo-700 tabular-nums">
                  ~{niche.grossMarginPct}% margin
                </span>
              </div>
              <h2 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-indigo-700">
                {niche.name}
              </h2>
              <dl className="mt-3 space-y-1 text-xs text-slate-600">
                <div className="flex justify-between">
                  <dt>Startup Cost:</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    {formatCurrencyWhole(niche.startupCostLow)} –{" "}
                    {formatCurrencyWhole(niche.startupCostHigh)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Typical Monthly:</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    {niche.earningsRangeMonthly}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>First Dollar:</dt>
                  <dd className="font-medium text-slate-800">
                    {niche.timeToFirstDollar}
                  </dd>
                </div>
              </dl>
            </div>
            <p className="mt-4 text-xs font-semibold text-indigo-700">
              Open Calculator & Guide →
            </p>
          </Link>
        ))}
      </div>

      <AdSlot slotId="hustle-index-bottom" format="horizontal" />
    </div>
  );
}
