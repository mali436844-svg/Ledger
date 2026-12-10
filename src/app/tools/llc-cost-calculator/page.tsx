import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { STATE_LLC_DATA } from "@/lib/data/llc-states";
import { LlcCostCalculator } from "@/components/tools/LlcCostCalculator";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/llc-cost-calculator`;

const FAQS = [
  {
    q: "Which US states have the lowest LLC filing and annual fees?",
    a: "Arizona ($50 setup, $0 annual report), Ohio ($99 setup, $0 annual report), Colorado ($50 setup, $25 annual), and Michigan ($50 setup, $25 annual) offer some of the lowest ongoing state costs.",
  },
  {
    q: "When does an S-Corp election save money over a regular LLC?",
    a: "Once annual net business profit consistently reaches $65,000–$80,000+, paying yourself a reasonable W-2 salary and taking remaining profit as distributions can save thousands in 15.3% self-employment tax even after ~$2,200/yr payroll and tax prep overhead.",
  },
  {
    q: "Do I need an LLC before getting a business bank account or EIN?",
    a: "No. Sole proprietors can obtain a free IRS EIN and open a separate business checking account right away, then upgrade to an LLC when liability exposure or B2B client contracts justify it.",
  },
];

export const metadata: Metadata = {
  title: "LLC Filing Fee & S-Corp Tax Savings Calculator (20 States)",
  description:
    "Compare Year-1 LLC filing fees, annual reports across 20 US states, and calculate exact S-Corp vs single-member LLC self-employment tax savings.",
  keywords: [
    "llc vs sole proprietorship",
    "llc vs s corp",
    "california llc filing fee",
    "texas llc filing fee",
    "florida llc filing fee",
  ],
  alternates: { canonical: "/tools/llc-cost-calculator" },
};

export default function LlcCostCalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "LLC Cost & S-Corp Calculator", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "LLC Filing Fee & S-Corp Tax Calculator",
            description:
              "20-state LLC fee estimator and S-Corp vs LLC self-employment tax savings simulator.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="Business Formation · 20 States + S-Corp Simulator"
        title="LLC Filing Fee & S-Corp Tax Calculator"
        description="Compare Year-1 state filing fees, annual report obligations, and whether electing S-Corp status saves net tax on your side-hustle or freelance profit."
        icon="llc"
        color="emerald"
        visualId="llc-formation"
      />

      <LlcCostCalculator />

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900">
          Dedicated State LLC Cost Guides (20 States)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Open your state&apos;s detailed breakdown for exact filing portals,
          processing timelines, and state tax rules:
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
          {STATE_LLC_DATA.map((st) => (
            <Link
              key={st.slug}
              href={`/llc-costs/${st.slug}`}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-500 hover:bg-indigo-50/50 hover:text-indigo-800"
            >
              {st.name} (${st.filingFee})
            </Link>
          ))}
        </div>
      </section>

      <AdSlot slotId="llc-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="Sole Proprietorship vs LLC vs S-Corp Explained"
        sections={[
          {
            heading: "Default LLC Taxation = Same as Sole Proprietorship",
            body: [
              "A single-member LLC gives you personal asset protection when operated cleanly with separate banking, but the IRS taxes it identically to a sole proprietorship on Schedule C unless you elect S-Corp status.",
            ],
            bullets: [
              "Home-state filing almost always beats Delaware/Wyoming if you operate locally.",
              "Factor in annual report fees (especially CA $800/yr, MA $500/yr, NV $350/yr).",
            ],
          },
          {
            heading: "How the S-Corp Reasonable Salary Split Works",
            body: [
              "With Form 2553 S-Corp election, only your reasonable W-2 salary incurs 15.3% FICA payroll tax. Remaining profit distributed to you as an owner draw avoids the 15.3% SE tax—just subtract ~$1,800–$2,500 for payroll software and Form 1120-S filing.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "LLC vs Sole Proprietorship for a Side Hustle",
            href: "/guides/llc-vs-sole-proprietorship-side-hustle",
            tag: "Guide",
          },
          {
            title: "How to Get an EIN & Business Bank Account",
            href: "/guides/business-bank-account-and-ein-checklist",
            tag: "Checklist",
          },
          {
            title: "1099 & Self-Employment Tax Calculator",
            href: "/tools/self-employment-tax-calculator",
            tag: "Tax Tool",
          },
        ]}
      />
    </div>
  );
}
