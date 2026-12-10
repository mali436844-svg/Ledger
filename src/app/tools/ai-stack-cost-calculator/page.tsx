import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { AiStackCostCalculator } from "@/components/tools/AiStackCostCalculator";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/ai-stack-cost-calculator`;

const FAQS = [
  {
    q: "How much does a typical startup AI tool stack cost per month?",
    a: "A 3-person startup subscribing to per-seat AI assistants, coding copilots, workflow automation, and meeting tools easily spends $250–$450/month. Switching to lean or self-hosted alternatives often cuts that bill by 60%–75%.",
  },
  {
    q: "When is self-hosted n8n cheaper than Zapier?",
    a: "Once your startup runs more than a few thousand automation tasks per month or builds multi-step AI agent workflows, Zapier plans jump to $49–$199+/mo, whereas self-hosted n8n on a modest cloud VPS stays around $10–$20/mo.",
  },
  {
    q: "Are AI software subscriptions tax deductible?",
    a: "Yes. Business software, cloud hosting, and AI SaaS subscriptions used for your startup or freelance work are generally 100% deductible as ordinary and necessary business expenses on Schedule C or your corporate return.",
  },
];

export const metadata: Metadata = {
  title: "Startup AI & SaaS Stack Cost Optimizer (Compare Seats & Savings)",
  description:
    "Compare monthly and annual startup costs for AI assistants, coding copilots, Zapier vs n8n automation, and meeting AI—plus calculate time ROI.",
  keywords: [
    "startup ai tools cost",
    "n8n vs zapier pricing",
    "cursor vs copilot cost",
    "saas stack optimizer",
  ],
  alternates: { canonical: "/tools/ai-stack-cost-calculator" },
};

export default function AiStackCostPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "Startup AI Stack Optimizer", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "Startup AI & SaaS Stack Cost Optimizer",
            description:
              "Compare paid per-seat startup AI subscriptions vs lean alternatives and measure time ROI.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="AI & Pricing · Lean Startup Tooling"
        title="Startup AI & SaaS Stack Cost Optimizer"
        description="Benchmark your team's monthly AI software spend across coding copilots, chatbots, and automation—and spot instant annual savings."
        icon="ai-stack"
        color="sky"
        visualId="ai-pricing"
      />

      <AiStackCostCalculator />

      <AdSlot slotId="aistack-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="How Lean Startups Trim SaaS Bloat Without Losing Speed"
        sections={[
          {
            heading: "Audit Per-Seat Licenses Every Quarter",
            body: [
              "Per-seat AI subscriptions multiply fast as teams grow. Separate daily power users (engineers, content leads) who justify $20–$25/mo seats from occasional users who thrive on shared API or free tiers.",
            ],
            bullets: [
              "Use pay-as-you-go API wrappers for low-frequency internal research.",
              "Consolidate meeting notes into your existing Google Workspace or Zoom suite.",
            ],
          },
          {
            heading: "Deduct Your Validated SaaS Stack",
            body: [
              "Track every software subscription in our browser-private Expense Tracker so nothing slips past your Schedule C write-offs at tax time.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "Startup Burn Rate & Runway Calculator",
            href: "/tools/startup-runway-calculator",
            tag: "Runway",
          },
          {
            title: "Daily Expense & Tax Deduction Tracker",
            href: "/tools/expense-deduction-tracker",
            tag: "Write-Offs",
          },
          {
            title: "Profit Margin, Markup & Stripe Fee Calculator",
            href: "/tools/profit-margin-markup-calculator",
            tag: "Margins",
          },
        ]}
      />
    </div>
  );
}
