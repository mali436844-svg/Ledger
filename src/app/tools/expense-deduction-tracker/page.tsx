import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { ExpenseDeductionTracker } from "@/components/tools/ExpenseDeductionTracker";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/expense-deduction-tracker`;

const FAQS = [
  {
    q: "How does this free expense tracker store my data?",
    a: "Your expense entries stay 100% private inside your browser's localStorage. You can export your complete ledger to a CSV spreadsheet at any time for Excel, Google Sheets, or your CPA.",
  },
  {
    q: "What is the 2026 IRS standard mileage deduction rate?",
    a: "Our quick mileage adder uses $0.725 per business mile to estimate vehicle write-offs for client travel, supply runs, and gig delivery miles.",
  },
  {
    q: "Why are business meals only 50% deductible?",
    a: "Under standard IRS rules, qualifying business meals with clients or while traveling for business are generally deductible at 50% of cost, which our tracker calculates automatically.",
  },
];

export const metadata: Metadata = {
  title: "Daily Expense Tracker & Tax Deduction Logger (Free CSV Export)",
  description:
    "Track daily business expenses, IRS mileage ($0.725/mi), and simplified home office tax deductions locally in your browser with instant CSV export.",
  keywords: [
    "daily expense tracker",
    "free expense tracker",
    "expense tracker for freelancers",
    "expense tracker for side hustle",
    "mileage deduction for gig workers",
    "business expense tracker csv",
    "home office deduction",
  ],
  alternates: { canonical: "/tools/expense-deduction-tracker" },
};

export default function ExpenseTrackerPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "Expense & Deduction Tracker", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "Daily Side-Hustle Expense & Deduction Tracker",
            description:
              "Private browser-based Schedule C expense logger with IRS mileage and home office quick adders and CSV export.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="Daily Ledger · Private Browser Storage + CSV Export"
        title="Daily Expense & Tax Deduction Tracker"
        description="Log Schedule C write-offs in seconds, calculate IRS mileage and home office deductions, and export clean CSV spreadsheets for tax season."
        icon="expense"
        color="teal"
        visualId="expense-cashflow"
      />

      <ExpenseDeductionTracker />

      <AdSlot slotId="expense-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="How Daily Expense Tracking Lowers Your 1099 Tax Bill"
        sections={[
          {
            heading: "Capture Small Receipts Before They Disappear",
            body: [
              "Most freelancers overpay taxes not because rates are too high, but because they forget $15–$80 recurring deductions (software, shipping supplies, parking, mileage) by April.",
            ],
            bullets: [
              "Log expenses weekly or right after client trips.",
              "Separate business meals (50% deductible) from supplies and software (100% deductible).",
              "Export CSV monthly as a backup for your tax preparer.",
            ],
          },
          {
            heading: "Standard Mileage vs Actual Auto Expenses",
            body: [
              "For most gig workers, consultants, and local service side hustles, the IRS Standard Mileage rate is simpler and often larger than tracking actual gas, repairs, and depreciation—just record date, destination, business purpose, and miles.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "2026 Freelancer Tax Deductions Checklist",
            href: "/guides/1099-tax-deductions-checklist",
            tag: "Guide",
          },
          {
            title: "1099 & Self-Employment Tax Calculator",
            href: "/tools/self-employment-tax-calculator",
            tag: "Calculator",
          },
          {
            title: "Free Invoice Generator",
            href: "/tools/free-invoice-generator",
            tag: "Daily Tool",
          },
        ]}
      />
    </div>
  );
}
