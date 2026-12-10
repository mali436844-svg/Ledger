import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { BusinessLoanDebtCalculator } from "@/components/tools/BusinessLoanDebtCalculator";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/business-loan-debt-calculator`;

const FAQS = [
  {
    q: "What is the difference between Debt Avalanche and Debt Snowball?",
    a: "Debt Avalanche puts every extra dollar toward the highest-APR debt first (minimizing total interest paid). Debt Snowball pays off the smallest balance first for faster psychological wins.",
  },
  {
    q: "How do origination fees affect a small business loan?",
    a: "An origination or SBA guarantee fee is deducted from your loan disbursement (or added to principal), reducing your net cash proceeds while you still repay interest on the full face amount.",
  },
  {
    q: "How large should a freelancer's emergency fund be?",
    a: "Because 1099 income is variable, most financial planners recommend 4–6 months of combined essential personal living expenses and fixed business overhead.",
  },
];

export const metadata: Metadata = {
  title: "Business Loan, Debt Snowball vs Avalanche & Emergency Fund Calculator",
  description:
    "Calculate monthly business/SBA loan payments, net proceeds after origination fees, compare Debt Snowball vs Avalanche payoff, and size your emergency runway.",
  keywords: [
    "business loan calculator",
    "debt payoff calculator",
    "debt snowball vs avalanche",
    "emergency fund calculator",
    "sba loan requirements",
  ],
  alternates: { canonical: "/tools/business-loan-debt-calculator" },
};

export default function BusinessLoanDebtPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "Loan & Debt Calculator", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "Business Loan & Debt Payoff Calculator",
            description:
              "Amortized small business loan calculator, Debt Snowball vs Avalanche simulator, and freelancer emergency fund runway tool.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="Financing & Cashflow · 3-in-1 Calculator"
        title="Business Loan, Debt Payoff & Runway Calculator"
        description="Model true borrowing costs before signing a loan, accelerate credit card payoff with side-hustle cash, and verify your emergency runway."
        icon="loan"
        color="rose"
        visualId="expense-cashflow"
      />

      <BusinessLoanDebtCalculator />

      <AdSlot slotId="loan-debt-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="Smart Capital & Debt Payoff Strategy for Solo Founders"
        sections={[
          {
            heading: "Check Debt Service Coverage Before Borrowing",
            body: [
              "Lenders want your business net operating income to cover loan payments by at least 1.25×. Always include origination fees when comparing term loans against SBA Microloans or 0% intro APR floats.",
            ],
          },
          {
            heading: "Use Side-Hustle Profit to Wipe High-APR Debt First",
            body: [
              "Paying off a 22% APR credit card delivers a guaranteed 22% risk-free return. Directing an extra $200–$400/month of side-hustle cash via the Avalanche method slashes payoff timelines by years.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "SBA Loans & Startup Funding Guide",
            href: "/guides/sba-loans-and-startup-funding-guide",
            tag: "Guide",
          },
          {
            title: "Side-Hustle Startup Cost Estimator",
            href: "/tools/side-hustle-profit-calculator",
            tag: "Calculator",
          },
          {
            title: "Daily Expense & Deduction Tracker",
            href: "/tools/expense-deduction-tracker",
            tag: "Daily Tool",
          },
        ]}
      />
    </div>
  );
}
