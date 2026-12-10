import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { SIDE_HUSTLE_NICHES } from "@/lib/data/side-hustles";
import { SideHustleProfitCalculator } from "@/components/tools/SideHustleProfitCalculator";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/side-hustle-profit-calculator`;

const FAQS = [
  {
    q: "Which side hustles have the lowest startup costs and fastest break-even?",
    a: "Service-based digital side hustles (freelance writing, virtual assisting, tutoring, web design) typically cost under $200–$350 to launch and break even within the very first month.",
  },
  {
    q: "Why does the calculator include a 25% tax reserve?",
    a: "Side-hustle profits are subject to 15.3% self-employment tax plus federal/state income tax. Modeling net profit after taxes prevents overestimating spendable cash.",
  },
];

export const metadata: Metadata = {
  title: "Side-Hustle Startup Cost, Break-Even & Profit Calculator (24 Niches)",
  description:
    "Estimate startup costs, break-even month, effective hourly profit, and Year-1 net income across 24 side-hustle business models.",
  keywords: [
    "side hustle ideas",
    "web design business startup costs",
    "etsy shop business startup costs",
    "cleaning business startup costs",
    "how much can you make with dropshipping",
  ],
  alternates: { canonical: "/tools/side-hustle-profit-calculator" },
};

export default function SideHustleProfitPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "Side-Hustle Profit Calculator", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "Side-Hustle Startup Cost & Profit Estimator",
            description:
              "Interactive break-even and monthly take-home calculator across 24 side-hustle business models.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="24 Business Models · Startup Cost & Break-Even"
        title="Side-Hustle Startup Cost & Profit Estimator"
        description="Test real unit economics before spending a dollar—compare startup capital, gross margins, tax reserves, and effective hourly return across 24 popular hustles."
        icon="hustle"
        color="amber"
        visualId="startup-runway"
      />

      <SideHustleProfitCalculator />

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900">
          Explore All 24 Side-Hustle Cost & Earnings Breakdowns
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
          {SIDE_HUSTLE_NICHES.map((n) => (
            <Link
              key={n.slug}
              href={`/side-hustles/${n.slug}`}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-500 hover:bg-indigo-50/50 hover:text-indigo-800"
            >
              {n.name}
            </Link>
          ))}
        </div>
      </section>

      <AdSlot slotId="hustle-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="Evaluating Side-Hustle Return on Time & Capital"
        sections={[
          {
            heading: "Look at Effective Hourly Net—Not Just Top-Line Revenue",
            body: [
              "An ecommerce store doing $4,000/month in gross sales at a 28% margin after ads and shipping leaves less take-home pay than a bookkeeping or cleaning side hustle doing $2,500/month at an 85% margin.",
            ],
            bullets: [
              "Always check Break-Even Months before financing inventory or equipment.",
              "Verify insurance requirements (especially local home services and ecommerce).",
            ],
          },
          {
            heading: "Reinvest Early Profits Into Zero-Debt Growth",
            body: [
              "Use the break-even timeline to keep fixed monthly subscriptions lean until client retainers or store orders comfortably cover overhead plus a 25% quarterly tax reserve.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "24 Side-Hustle Directory",
            href: "/side-hustles",
            tag: "Directory",
          },
          {
            title: "Freelance Rate Calculator",
            href: "/tools/freelance-rate-calculator",
            tag: "Pricing",
          },
          {
            title: "1099 Tax Calculator",
            href: "/tools/self-employment-tax-calculator",
            tag: "Tax Tool",
          },
        ]}
      />
    </div>
  );
}
