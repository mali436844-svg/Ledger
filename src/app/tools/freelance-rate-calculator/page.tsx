import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { FreelanceRateCalculator } from "@/components/tools/FreelanceRateCalculator";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/freelance-rate-calculator`;

const FAQS = [
  {
    q: "How do I calculate my freelance hourly rate from a target salary?",
    a: "Start with your target net income, divide by (1 - tax buffer), add annual software/insurance overhead, and divide by your actual billable hours (accounting for weeks off and non-billable pitching/admin time).",
  },
  {
    q: "How much extra should I charge on Upwork vs Fiverr?",
    a: "To net the exact same hourly rate before tax, add an 11.1% markup on Upwork (10% fee) and a 25% markup on Fiverr (20% fee) compared to direct ACH invoicing.",
  },
];

export const metadata: Metadata = {
  title: "Freelance Hourly Rate Calculator & Upwork / Fiverr Fee Calculator",
  description:
    "Calculate your minimum freelance hourly rate and day rate after taxes, overhead, and unpaid admin time—plus exact Upwork (10%) vs Fiverr (20%) fee markups.",
  keywords: [
    "freelance rate calculator",
    "freelance hourly rate calculator",
    "upwork fee calculator",
    "fiverr fee calculator",
    "how to price freelance work",
    "upwork vs fiverr",
  ],
  alternates: { canonical: "/tools/freelance-rate-calculator" },
};

export default function FreelanceRatePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "Freelance Rate Calculator", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "Freelance Rate & Platform Fee Calculator",
            description:
              "Compute sustainable freelance hourly rates, day rates, and Upwork/Fiverr fee markups.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="Pricing Strategy · Upwork vs Fiverr vs Direct"
        title="Freelance Rate & Platform Fee Calculator"
        description="Never underprice your services again. Factor in self-employment taxes, vacation weeks, non-billable admin hours, and marketplace fees."
        icon="rate"
        color="cyan"
        visualId="ai-pricing"
      />

      <FreelanceRateCalculator />

      <AdSlot slotId="freelance-rate-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="Why W-2 Hourly Math Fails Freelancers"
        sections={[
          {
            heading: "Account for Unpaid Admin & Self-Employment Tax",
            body: [
              "Dividing an $80,000 salary by 2,080 hours ($38.46/hr) is the fastest way to burn out as a freelancer. Solopreneurs spend 15%–30% of their week marketing, sending invoices, and answering leads—and pay 15.3% SE tax plus overhead.",
            ],
            bullets: [
              "48 working weeks minus 20% admin time yields ~1,152 true billable hours at 30 hrs/wk.",
              "Always price in a 25%–30% federal + SE tax buffer before setting your rate.",
            ],
          },
          {
            heading: "Protect Margins Across Marketplaces",
            body: [
              "When quoting on Fiverr (20% fee) or Upwork (10% fee), adjusting your quoted rate upward ensures platform commissions don't erode your take-home pay.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "Upwork vs Fiverr vs Direct Clients Guide",
            href: "/guides/upwork-vs-fiverr-vs-direct-clients",
            tag: "Guide",
          },
          {
            title: "Free Invoice Generator",
            href: "/tools/free-invoice-generator",
            tag: "Daily Tool",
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
