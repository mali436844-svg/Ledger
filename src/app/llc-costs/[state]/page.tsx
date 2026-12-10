import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { STATE_LLC_DATA } from "@/lib/data/llc-states";
import { SITE_CONFIG } from "@/lib/site-config";
import { formatCurrencyExact } from "@/lib/format";
import { LlcCostCalculator } from "@/components/tools/LlcCostCalculator";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/components/JsonLd";

export function generateStaticParams() {
  return STATE_LLC_DATA.map((s) => ({ state: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const info = STATE_LLC_DATA.find((s) => s.slug === state);
  if (!info) return {};

  const feeStr = formatCurrencyExact(info.filingFee);
  const annualStr = formatCurrencyExact(info.annualReportFee);

  return {
    title: `${info.name} LLC Filing Fee (${feeStr}) & Annual Cost Guide (2026)`,
    description: `How to start an LLC in ${info.name}: ${feeStr} state filing fee, ${annualStr} ${info.annualFrequency.toLowerCase()} fee, processing times, and S-Corp tax savings calculator.`,
    keywords: [
      `${info.name.toLowerCase()} llc filing fee`,
      `how to start an llc in ${info.name.toLowerCase()}`,
      `form llc in ${info.name.toLowerCase()}`,
      `${info.name.toLowerCase()} llc registered agent`,
    ],
    alternates: { canonical: `/llc-costs/${info.slug}` },
  };
}

export default async function StateLlcDetailPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const info = STATE_LLC_DATA.find((s) => s.slug === state);
  if (!info) notFound();

  const pageUrl = `${SITE_CONFIG.url}/llc-costs/${info.slug}`;
  const agentFee = 125;
  const year1Diy = info.filingFee;
  const year1Agent = info.filingFee + agentFee;
  const year2Diy =
    info.annualFrequency === "Biennial" ? 0 : info.annualReportFee;
  const year2Agent = year2Diy + agentFee;
  const year3Diy = info.annualReportFee;
  const year3Agent = year3Diy + agentFee;
  const total3YrDiy = year1Diy + year2Diy + year3Diy;
  const total3YrAgent = year1Agent + year2Agent + year3Agent;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "LLC Costs", url: `${SITE_CONFIG.url}/llc-costs` },
            { name: `${info.name} LLC`, url: pageUrl },
          ]),
          buildFaqSchema(info.faqs),
        ]}
      />

      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-800">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/llc-costs" className="hover:text-slate-800">
          LLC Costs
        </Link>{" "}
        / <span className="font-semibold text-slate-800">{info.name}</span>
      </nav>

      <ToolPageHero
        eyebrow={`${info.name} (${info.abbr}) · 2026 Formation Breakdown`}
        title={`How to Start an LLC in ${info.name}: Filing Fees & Tax Guide`}
        description={info.personalIncomeTaxNote}
        icon="llc"
        color="emerald"
        visualId="llc-formation"
      />

      {/* Top 4-Card KPI Strip with Consistent Numeric Formatting */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:p-5">
          <p className="text-[11px] font-bold text-indigo-800 uppercase">
            Initial Filing Fee
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
            {formatCurrencyExact(info.filingFee)}
          </p>
          <p className="mt-1 text-xs text-indigo-800">One-time state fee</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
          <p className="text-[11px] font-bold text-slate-500 uppercase">
            Ongoing Renewal
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
            {formatCurrencyExact(info.annualReportFee)}
          </p>
          <p className="mt-1 text-xs text-slate-500">{info.annualFrequency}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
          <p className="text-[11px] font-bold text-slate-500 uppercase">
            3-Year DIY Total
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
            {formatCurrencyExact(total3YrDiy)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Without paid agent</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
          <p className="text-[11px] font-bold text-slate-500 uppercase">
            Approval Speed
          </p>
          <p className="mt-1.5 text-base font-extrabold text-slate-900 sm:text-lg">
            {info.processingDays}
          </p>
          <p className="mt-1 truncate text-xs text-slate-500">{info.agency}</p>
        </div>
      </div>

      <LlcCostCalculator initialStateSlug={info.slug} />

      <AdSlot slotId="state-llc-below-tool" format="horizontal" />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900">
            {info.name} LLC Checklist (4 Steps)
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-600">
            <li>
              <strong className="text-slate-900">
                Verify Name &amp; Registered Agent:
              </strong>{" "}
              Confirm business name availability on the {info.agency} portal and
              designate a registered agent in {info.name}.
            </li>
            <li>
              <strong className="text-slate-900">
                File Formation Articles ({formatCurrencyExact(info.filingFee)}):
              </strong>{" "}
              Submit online ({info.processingDays}) rather than paying inflated
              formation upsells.
            </li>
            <li>
              <strong className="text-slate-900">Get a Free IRS EIN:</strong>{" "}
              Apply directly at IRS.gov for $0.00 and draft a single-member
              Operating Agreement.
            </li>
            <li>
              <strong className="text-slate-900">
                Open Separate Business Banking:
              </strong>{" "}
              Keep client payouts separate from personal funds to preserve your
              limited liability protection.
            </li>
          </ol>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900">
            {info.name} LLC FAQs
          </h2>
          <div className="mt-4 space-y-4">
            {info.faqs.map((f) => (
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
        </section>
      </div>

      {/* Responsive 3-Year Cost Projection */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">
          3-Year {info.name} LLC Cost Projection (DIY vs Registered Agent)
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          All amounts formatted consistently in USD. Commercial registered agent
          modeled at {formatCurrencyExact(agentFee)}/year.
        </p>

        {/* Mobile Stacked Rows */}
        <div className="mt-4 space-y-2.5 sm:hidden">
          {[
            { label: "Year 1 (Formation)", diy: year1Diy, agent: year1Agent },
            { label: "Year 2 Renewal", diy: year2Diy, agent: year2Agent },
            { label: "Year 3 Renewal", diy: year3Diy, agent: year3Agent },
          ].map((row) => (
            <div
              key={row.label}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <p className="text-xs font-bold text-slate-800">{row.label}</p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-500">DIY (Self-Agent)</span>
                  <p className="font-bold text-slate-900 tabular-nums">
                    {formatCurrencyExact(row.diy)}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">With Agent</span>
                  <p className="font-bold text-slate-900 tabular-nums">
                    {formatCurrencyExact(row.agent)}
                  </p>
                </div>
              </div>
            </div>
          ))}
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/80 p-3.5">
            <p className="text-xs font-bold text-indigo-900">
              3-Year Cumulative Total
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-xs text-indigo-700">DIY Total</span>
                <p className="font-extrabold text-slate-900 tabular-nums">
                  {formatCurrencyExact(total3YrDiy)}
                </p>
              </div>
              <div>
                <span className="text-xs text-indigo-700">With Agent</span>
                <p className="font-extrabold text-slate-900 tabular-nums">
                  {formatCurrencyExact(total3YrAgent)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tablet/Desktop Table */}
        <div className="mt-4 hidden overflow-x-auto sm:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                <th className="py-2.5">Timeline</th>
                <th className="py-2.5 text-right">DIY (Self-Agent)</th>
                <th className="py-2.5 text-right">
                  With Registered Agent ({formatCurrencyExact(agentFee)}/yr)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              <tr>
                <td className="py-3 font-semibold text-slate-800">
                  Year 1 (Formation)
                </td>
                <td className="py-3 text-right font-semibold text-slate-900">
                  {formatCurrencyExact(year1Diy)}
                </td>
                <td className="py-3 text-right font-semibold text-slate-900">
                  {formatCurrencyExact(year1Agent)}
                </td>
              </tr>
              <tr>
                <td className="py-3 font-semibold text-slate-800">
                  Year 2 Renewal
                </td>
                <td className="py-3 text-right font-semibold text-slate-900">
                  {formatCurrencyExact(year2Diy)}
                </td>
                <td className="py-3 text-right font-semibold text-slate-900">
                  {formatCurrencyExact(year2Agent)}
                </td>
              </tr>
              <tr>
                <td className="py-3 font-semibold text-slate-800">
                  Year 3 Renewal
                </td>
                <td className="py-3 text-right font-semibold text-slate-900">
                  {formatCurrencyExact(year3Diy)}
                </td>
                <td className="py-3 text-right font-semibold text-slate-900">
                  {formatCurrencyExact(year3Agent)}
                </td>
              </tr>
              <tr className="bg-indigo-50/70 font-extrabold text-slate-900">
                <td className="px-3 py-3 text-indigo-900">
                  3-Year Cumulative Total
                </td>
                <td className="py-3 text-right text-indigo-900">
                  {formatCurrencyExact(total3YrDiy)}
                </td>
                <td className="px-3 py-3 text-right text-indigo-900">
                  {formatCurrencyExact(total3YrAgent)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href="/guides/llc-vs-sole-proprietorship-side-hustle"
            className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200"
          >
            Read: LLC vs Sole Proprietorship →
          </Link>
          <Link
            href="/guides/business-bank-account-and-ein-checklist"
            className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200"
          >
            Free IRS EIN &amp; Banking Checklist →
          </Link>
          <Link
            href="/llc-costs"
            className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200"
          >
            Compare All 20 States →
          </Link>
        </div>
      </section>
    </div>
  );
}
