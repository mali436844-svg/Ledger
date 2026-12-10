import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SIDE_HUSTLE_NICHES } from "@/lib/data/side-hustles";
import { SITE_CONFIG } from "@/lib/site-config";
import { formatCurrencyWhole } from "@/lib/format";
import { SideHustleProfitCalculator } from "@/components/tools/SideHustleProfitCalculator";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/components/JsonLd";

export function generateStaticParams() {
  return SIDE_HUSTLE_NICHES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const niche = SIDE_HUSTLE_NICHES.find((n) => n.slug === slug);
  if (!niche) return {};

  const keywordBase = niche.name.replace(" Business", "").toLowerCase();

  return {
    title: `${niche.name} Startup Costs & Earnings Calculator (${formatCurrencyWhole(niche.startupCostLow)}–${formatCurrencyWhole(niche.startupCostHigh)})`,
    description: `How to start a ${keywordBase} side hustle: startup costs (${formatCurrencyWhole(niche.startupCostLow)}–${formatCurrencyWhole(niche.startupCostHigh)}), monthly income (${niche.earningsRangeMonthly}), tax rules, and break-even estimator.`,
    keywords: [
      `how to start a ${keywordBase} business`,
      `${keywordBase} business startup costs`,
      `how much can you make with ${keywordBase}`,
    ],
    alternates: { canonical: `/side-hustles/${niche.slug}` },
  };
}

export default async function SideHustleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const niche = SIDE_HUSTLE_NICHES.find((n) => n.slug === slug);
  if (!niche) notFound();

  const pageUrl = `${SITE_CONFIG.url}/side-hustles/${niche.slug}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Side Hustles", url: `${SITE_CONFIG.url}/side-hustles` },
            { name: niche.name, url: pageUrl },
          ]),
          buildFaqSchema(niche.faqs),
        ]}
      />

      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-800">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/side-hustles" className="hover:text-slate-800">
          Side Hustles
        </Link>{" "}
        / <span className="font-semibold text-slate-800">{niche.name}</span>
      </nav>

      <ToolPageHero
        eyebrow={`${niche.category} · Startup Cost & Profit Model`}
        title={`${niche.name}: Startup Costs, Profit & Tax Guide`}
        description={`Typical launch cost runs ${formatCurrencyWhole(niche.startupCostLow)} to ${formatCurrencyWhole(niche.startupCostHigh)} with typical monthly earnings of ${niche.earningsRangeMonthly}. Customize the numbers below for your schedule and local pricing.`}
        icon="hustle"
        color="amber"
        visualId="startup-runway"
      />

      <SideHustleProfitCalculator initialSlug={niche.slug} />

      <AdSlot slotId="hustle-detail-below-tool" format="horizontal" />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900">
            Essential Launch Stack & Costs
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            {niche.keyToolsAndCosts.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
            <strong className="text-slate-900">Tax & Insurance Note:</strong>{" "}
            {niche.taxAndInsuranceNote}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4">
            {niche.faqs.map((f) => (
              <div
                key={f.q}
                className="border-b border-slate-100 pb-3 last:border-0"
              >
                <h3 className="text-sm font-bold text-slate-900">{f.q}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/tools/self-employment-tax-calculator"
              className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200"
            >
              Estimate 1099 Taxes →
            </Link>
            <Link
              href="/tools/free-invoice-generator"
              className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200"
            >
              Create Free Invoice →
            </Link>
            <Link
              href="/tools/expense-deduction-tracker"
              className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200"
            >
              Log Startup Expenses →
            </Link>
          </div>
        </section>
      </div>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900">
          Financial Hygiene Checklist for {niche.name}
        </h2>
        <div className="mt-4 grid gap-4 text-sm text-slate-600 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="font-bold text-slate-900">1. Separate Banking</p>
            <p className="mt-1 text-xs leading-relaxed">
              Route every customer payment into a dedicated no-fee checking
              account so Schedule C bookkeeping stays clean from day one.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="font-bold text-slate-900">2. Weekly Write-Offs</p>
            <p className="mt-1 text-xs leading-relaxed">
              Track startup tools, mileage ($0.725/mi), and supplies weekly in
              our browser-private ledger to avoid missing deductions.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="font-bold text-slate-900">3. 25% Tax Reserve</p>
            <p className="mt-1 text-xs leading-relaxed">
              Move 25%–30% of net profit into savings ahead of IRS Form 1040-ES
              quarterly deadlines (Apr 15, Jun 15, Sep 15, Jan 15).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
