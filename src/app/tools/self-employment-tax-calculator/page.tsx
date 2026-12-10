import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { SelfEmploymentTaxCalculator } from "@/components/tools/SelfEmploymentTaxCalculator";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/self-employment-tax-calculator`;

const FAQS = [
  {
    q: "How much tax do I pay on 1099 or side-hustle income in 2026?",
    a: "Most freelancers pay two federal layers: 15.3% self-employment tax (12.4% Social Security + 2.9% Medicare) on 92.35% of net profit, plus federal income tax at your marginal bracket (10%–37%) after the half-SE tax deduction, standard deduction, and QBI 20% deduction.",
  },
  {
    q: "What is the minimum income before self-employment tax applies?",
    a: "Under IRS Schedule SE rules, you owe self-employment tax once your net self-employment earnings reach $400 or more for the tax year.",
  },
  {
    q: "How does having a W-2 day job affect my side-hustle taxes?",
    a: "Your W-2 income fills up your lower federal tax brackets first, so side-hustle profits are taxed at your top marginal rate. However, if your W-2 wages already exceed the $184,500 Social Security cap, you owe 0% additional Social Security tax on 1099 earnings.",
  },
  {
    q: "When are 2026 quarterly estimated taxes due?",
    a: "IRS Form 1040-ES quarterly deadlines fall on April 15, June 15, September 15, and January 15 of the following year (adjusted to the next business day if falling on a weekend or holiday).",
  },
];

export const metadata: Metadata = {
  title: "2026 Self-Employment & 1099 Tax Calculator (Quarterly 1040-ES)",
  description:
    "Calculate 2026 self-employment tax (15.3%), federal brackets, QBI 20% deduction, mileage & home office write-offs, 1099 vs W-2 parity, and quarterly 1040-ES payments.",
  keywords: [
    "self employment tax calculator",
    "1099 tax calculator",
    "quarterly estimated taxes",
    "how much tax on side hustle income",
    "1099 vs w2",
  ],
  alternates: { canonical: "/tools/self-employment-tax-calculator" },
};

export default function SelfEmploymentTaxPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "1099 Tax Calculator", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "2026 Self-Employment & 1099 Tax Calculator",
            description:
              "Interactive 1099, side-hustle, and quarterly estimated tax calculator using 2026 IRS parameters.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="2026 Tax Estimator · Form Schedule SE & 1040-ES"
        title="Self-Employment & 1099 Tax Calculator"
        description="Estimate your exact Social Security, Medicare, federal income, and state taxes on freelance or side-hustle income—including W-2 day-job bracket stacking and quarterly 1040-ES targets."
        icon="tax"
        color="indigo"
        visualId="tax-planning"
      />

      <SelfEmploymentTaxCalculator />

      <AdSlot slotId="1099-tax-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="How Our 2026 1099 Tax Formula Works"
        sections={[
          {
            heading: "1. Net Schedule C Profit & Business Deductions",
            body: [
              "Self-employment taxes are never calculated on gross 1099 revenue. First, subtract direct business expenses, business mileage ($0.725/mile), and simplified home office deductions ($5/sq ft up to 300 sq ft) to determine Net Schedule C Profit.",
            ],
            bullets: [
              "Taxable SE Base = Net Profit × 92.35% (IRS Schedule SE adjustment).",
              "12.4% Social Security applies up to the $184,500 combined wage cap.",
              "2.9% Medicare applies to all net SE earnings (+0.9% over threshold).",
            ],
          },
          {
            heading: "2. Half-SE Tax & 20% QBI Pass-Through Deduction",
            body: [
              "The IRS allows self-employed workers to deduct 50% of their Social Security and Medicare tax above-the-line, plus up to 20% of Qualified Business Income (Section 199A) for eligible sole proprietors and single-member LLCs.",
            ],
            bullets: [
              "Combine W-2 + Net 1099 Profit − Half-SE Deduction − Standard Deduction.",
              "Subtract QBI (20% of qualified profit, capped at 20% of taxable income).",
              "Compare W-2-only tax vs combined tax to isolate the true 1099 tax burden.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "Quarterly Estimated Taxes (1040-ES) Guide",
            href: "/guides/quarterly-estimated-taxes-1040-es",
            tag: "Guide",
          },
          {
            title: "Daily Expense & Deduction Tracker",
            href: "/tools/expense-deduction-tracker",
            tag: "Daily Tool",
          },
          {
            title: "LLC vs S-Corp Tax Savings Calculator",
            href: "/tools/llc-cost-calculator",
            tag: "Calculator",
          },
        ]}
      />
    </div>
  );
}
