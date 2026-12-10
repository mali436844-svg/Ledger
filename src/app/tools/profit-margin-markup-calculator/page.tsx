import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { ProfitMarginCalculator } from "@/components/tools/ProfitMarginCalculator";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/profit-margin-markup-calculator`;

const FAQS = [
  {
    q: "What is the difference between profit margin and markup?",
    a: "Profit margin is profit divided by selling price (e.g. $20 profit on a $50 sale = 40% margin). Markup is profit divided by cost (e.g. $20 profit on a $30 cost = 66.7% markup).",
  },
  {
    q: "How much does Stripe charge per transaction?",
    a: "Standard US online card processing on Stripe and Shopify Payments is 2.9% + $0.30 per successful card charge. PayPal standard merchant checkout is typically 3.49% + $0.49.",
  },
  {
    q: "How do I calculate monthly break-even units?",
    a: "Divide your monthly fixed overhead (software, rent, subscriptions) by your net contribution per sale after unit cost and payment processing fees.",
  },
];

export const metadata: Metadata = {
  title: "Profit Margin, Markup & Stripe / PayPal Fee Calculator",
  description:
    "Calculate gross profit margin vs markup percentage, exact Stripe & PayPal fees (2.9% + $0.30), unit net profit, and daily/monthly break-even volume.",
  keywords: [
    "profit margin calculator",
    "gross margin calculator",
    "markup vs margin calculator",
    "stripe fee calculator",
    "paypal fee calculator",
    "ecommerce unit economics",
  ],
  alternates: { canonical: "/tools/profit-margin-markup-calculator" },
};

export default function ProfitMarginPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "Profit Margin & Stripe Fees", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "Profit Margin, Markup & Stripe Fee Calculator",
            description:
              "Calculate unit margins, markup percentages, payment processor fees, and monthly break-even volume.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="AI & Pricing · Unit Economics Waterfall"
        title="Profit Margin, Markup & Stripe Fee Calculator"
        description="Know your true net profit per order after COGS and payment processor fees—plus exact monthly break-even unit targets."
        icon="margin"
        color="cyan"
        visualId="ai-pricing"
      />

      <ProfitMarginCalculator />

      <AdSlot slotId="margin-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="Margin vs Markup & Payment Fee Formulas"
        sections={[
          {
            heading: "Avoiding the Classic Margin vs Markup Mistake",
            body: [
              "Many first-time founders add a 30% markup to product cost expecting a 30% gross margin. In reality, a 30% markup yields only a 23.1% gross margin—and after Stripe fees, net margin drops further.",
            ],
            bullets: [
              "Gross Margin % = (Price - Cost) / Price × 100",
              "Markup % = (Price - Cost) / Cost × 100",
              "Net Contribution = Price - Payment Fee - Unit Cost",
            ],
          },
          {
            heading: "When to Offer ACH or Annual Billing",
            body: [
              "On low-ticket items ($10–$25), Stripe's $0.30 fixed fee eats 3%–6% of gross revenue. For B2B retainers above $1,000, offering ACH bank transfers saves ~3% straight to your bottom line.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "Freelance Rate & Platform Fee Calculator",
            href: "/tools/freelance-rate-calculator",
            tag: "Pricing",
          },
          {
            title: "Side-Hustle Startup Cost & Profit Estimator",
            href: "/tools/side-hustle-profit-calculator",
            tag: "24 Niches",
          },
          {
            title: "Free Invoice Generator & PDF Builder",
            href: "/tools/free-invoice-generator",
            tag: "PDF Tool",
          },
        ]}
      />
    </div>
  );
}
