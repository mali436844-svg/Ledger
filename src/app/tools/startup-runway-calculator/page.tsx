import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { StartupRunwayCalculator } from "@/components/tools/StartupRunwayCalculator";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/startup-runway-calculator`;

const FAQS = [
  {
    q: "How do you calculate startup cash runway?",
    a: "Basic runway divides current cash balance by monthly net burn (monthly operating expenses minus monthly revenue). Our model goes further by compounding monthly MRR growth and expense growth over 60 months to pinpoint your break-even or zero-cash month.",
  },
  {
    q: "What does Default Alive mean for a startup?",
    a: "Coined by Paul Graham, a startup is Default Alive if its current cash and revenue growth rate allow it to reach profitability before running out of money—without raising another funding round.",
  },
  {
    q: "How many months of runway should a founder keep?",
    a: "Most seed-stage startups and bootstrapped teams aim for 12–18 months of runway, giving enough buffer to iterate on product-market fit or close revenue milestones without panic.",
  },
];

export const metadata: Metadata = {
  title: "Startup Burn Rate & Cash Runway Calculator (60-Month Forecast)",
  description:
    "Free startup runway calculator: model cash balance, gross vs net burn rate, MRR growth, zero-cash date, and Default Alive break-even timeline.",
  keywords: [
    "startup runway calculator",
    "burn rate calculator",
    "cash runway estimator",
    "saas burn rate model",
  ],
  alternates: { canonical: "/tools/startup-runway-calculator" },
};

export default function StartupRunwayPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "Startup Burn & Runway", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "Startup Burn Rate & Runway Calculator",
            description:
              "Interactive 60-month cash runway, net burn, and break-even estimator for startups.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="Startup & Runway · 60-Month Cash Projection"
        title="Startup Burn Rate & Runway Calculator"
        description="Measure gross burn, net burn, and exact zero-cash date while modeling monthly MRR growth and planned one-time expenses."
        icon="runway"
        color="amber"
        visualId="startup-runway"
      />

      <StartupRunwayCalculator />

      <AdSlot slotId="runway-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="Gross Burn vs Net Burn & Runway Math"
        sections={[
          {
            heading: "Why Net Burn Matters More Than Gross Burn",
            body: [
              "Gross burn is your total monthly cash outflow (payroll, servers, SaaS, marketing). Net burn subtracts monthly cash revenue from gross burn to show how much bank balance actually disappears each month.",
            ],
            bullets: [
              "Always subtract planned one-time expenses (equipment, legal retainers, deposits) from cash before dividing.",
              "Even 10%–15% monthly MRR compounding dramatically extends runway compared to static linear estimates.",
            ],
          },
          {
            heading: "Levers to Extend Runway Immediately",
            body: [
              "When runway drops under 9 months, audit recurring SaaS/AI seats, shift annual vendor contracts to monthly flexibility only where needed, and accelerate high-margin B2B invoice collection.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "Startup AI & SaaS Stack Cost Optimizer",
            href: "/tools/ai-stack-cost-calculator",
            tag: "Cost Cut",
          },
          {
            title: "LLC Filing Fee & S-Corp Tax Calculator",
            href: "/tools/llc-cost-calculator",
            tag: "Formation",
          },
          {
            title: "Business Loan & Debt Payoff Calculator",
            href: "/tools/business-loan-debt-calculator",
            tag: "Cashflow",
          },
        ]}
      />
    </div>
  );
}
