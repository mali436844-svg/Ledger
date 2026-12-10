import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { QuoteEstimateGenerator } from "@/components/tools/QuoteEstimateGenerator";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/quote-estimate-generator`;

const FAQS = [
  {
    q: "What is the difference between a project quote and an invoice?",
    a: "A quote (or estimate) is sent before work starts to agree on scope, deliverables, validity date, and deposit percentage. Once approved and delivered, you bill the client with an invoice.",
  },
  {
    q: "How much upfront deposit should freelancers request?",
    a: "A 30%–50% upfront deposit is industry standard for web design, consulting, and creative sprints, protecting your calendar from mid-project cancellations.",
  },
  {
    q: "Are my client quote drafts private?",
    a: "Yes. All quote lines, client emails, and scope notes stay locally in your browser's localStorage and print cleanly to PDF without uploading data to any server.",
  },
];

export const metadata: Metadata = {
  title: "Free Quote & Project Estimate PDF Generator (No Sign-Up)",
  description:
    "Create clean, itemized client quotes and project estimates with deposit percentages, validity dates, browser draft saving, and instant PDF export.",
  keywords: [
    "free quote generator",
    "free estimate generator",
    "project estimate template",
    "freelance proposal pdf",
    "client estimate builder",
  ],
  alternates: { canonical: "/tools/quote-estimate-generator" },
};

export default function QuoteEstimatePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "Quote & Estimate PDF Builder", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "Project Quote & Estimate PDF Builder",
            description:
              "Free browser-private client quote and project proposal PDF generator.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="Invoicing & Docs · Client Proposals"
        title="Free Project Quote & Estimate PDF Builder"
        description="Send crisp milestone estimates with upfront deposit terms, expiration dates, and instant print-to-PDF export—no sign-up required."
        icon="quote"
        color="violet"
        visualId="invoice-docs"
        hideOnPrint
      />

      <QuoteEstimateGenerator />

      <AdSlot slotId="quote-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="Best Practices for Winning Client Quotes"
        sections={[
          {
            heading: "Lock In Scope & Validity Dates",
            body: [
              "Always include a 14–30 day quote expiration date and list explicit deliverables so scope creep doesn't erode your effective hourly rate.",
            ],
            bullets: [
              "Break projects into 2–4 clear milestone line items instead of one vague lump sum.",
              "Require a 50% deposit before booking sprint capacity on your calendar.",
            ],
          },
          {
            heading: "From Approved Quote to Final Invoice",
            body: [
              "Once your client signs off on the estimate, generate the deposit or final bill in seconds using our Free Invoice Generator.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "Free Invoice Generator & PDF Builder",
            href: "/tools/free-invoice-generator",
            tag: "Invoicing",
          },
          {
            title: "Freelance Rate & Platform Fee Calculator",
            href: "/tools/freelance-rate-calculator",
            tag: "Pricing",
          },
          {
            title: "Daily Expense & Tax Deduction Tracker",
            href: "/tools/expense-deduction-tracker",
            tag: "Bookkeeping",
          },
        ]}
      />
    </div>
  );
}
