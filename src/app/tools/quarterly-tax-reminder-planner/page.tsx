import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { QuarterlyTaxPlanner } from "@/components/tools/QuarterlyTaxPlanner";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/quarterly-tax-reminder-planner`;

const FAQS = [
  {
    q: "What is the IRS Safe Harbor rule for quarterly taxes?",
    a: "You avoid underpayment penalties if your quarterly payments (plus W-2 withholding) cover at least 90% of your current-year tax OR 100% of your prior-year total tax (110% if your prior-year AGI exceeded $150,000).",
  },
  {
    q: "What are the 2026 IRS Form 1040-ES quarterly due dates?",
    a: "Q1 is due April 15, 2026; Q2 is due June 15, 2026; Q3 is due September 15, 2026; and Q4 is due January 15, 2027.",
  },
  {
    q: "Do I have to pay quarterly if I already have a W-2 day job?",
    a: "Only if you expect to owe $1,000 or more after subtracting your W-2 withholding. You can also increase your W-2 Form W-4 withholding instead of making separate 1040-ES payments.",
  },
];

export const metadata: Metadata = {
  title: "2026 Quarterly Estimated Tax (1040-ES) & Safe Harbor Planner",
  description:
    "Calculate your IRS Safe Harbor quarterly estimated tax payment (90% current vs 100%/110% prior year), monthly savings target, and download .ics reminders.",
  keywords: [
    "quarterly estimated tax calculator",
    "irs safe harbor rule",
    "1040 es due dates 2026",
    "quarterly tax reminder",
  ],
  alternates: { canonical: "/tools/quarterly-tax-reminder-planner" },
};

export default function QuarterlyTaxPlannerPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "Quarterly Tax Planner", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "2026 Quarterly Tax & Safe Harbor Planner",
            description:
              "IRS Form 1040-ES Safe Harbor calculator and downloadable .ics deadline reminder generator.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="Taxes & Compliance · Form 1040-ES Safe Harbor"
        title="2026 Quarterly Tax & Safe Harbor Planner"
        description="Find the lowest penalty-free IRS Safe Harbor payment across all four 2026 deadlines and export calendar reminders in one click."
        icon="quarterly"
        color="indigo"
        visualId="tax-planning"
      />

      <QuarterlyTaxPlanner />

      <AdSlot slotId="quarterly-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="How IRS Form 1040-ES Safe Harbor Protects Freelancers"
        sections={[
          {
            heading: "90% Current Year vs 100%/110% Prior Year",
            body: [
              "When freelance or startup income jumps mid-year, predicting your final tax bill is tough. The IRS lets you anchor payments to last year's return (100% of prior-year tax, or 110% if prior AGI topped $150,000) and pay zero underpayment penalty.",
            ],
            bullets: [
              "If your income dropped this year, 90% of your lower current-year estimate preserves cash.",
              "If your income surged, the 100%/110% prior-year anchor protects you until April.",
            ],
          },
          {
            heading: "Don't Forget IRS Direct Pay",
            body: [
              "Pay directly from your checking account at irs.gov/payments under 'Estimated Tax (1040-ES)' with zero credit card fee.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "1099 & Self-Employment Tax Calculator",
            href: "/tools/self-employment-tax-calculator",
            tag: "Tax Estimator",
          },
          {
            title: "Quarterly Estimated Taxes Guide",
            href: "/guides/quarterly-estimated-taxes-1040-es",
            tag: "Guide",
          },
          {
            title: "Daily Expense & Tax Deduction Tracker",
            href: "/tools/expense-deduction-tracker",
            tag: "Write-Offs",
          },
        ]}
      />
    </div>
  );
}
