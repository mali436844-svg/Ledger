import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { FreeInvoiceGenerator } from "@/components/tools/FreeInvoiceGenerator";
import { ToolEditorialSection } from "@/components/ToolEditorialSection";
import { ToolPageHero } from "@/components/ToolPageHero";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildToolAppSchema,
} from "@/components/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/tools/free-invoice-generator`;

const FAQS = [
  {
    q: "Is this freelance invoice generator really free without watermarks?",
    a: "Yes. You can create unlimited itemized invoices, save drafts directly in your browser's localStorage, and print or save clean PDFs with zero watermarks or account registration.",
  },
  {
    q: "What should every 1099 freelancer include on a client invoice?",
    a: "Every professional invoice should list a unique invoice number, issue date, payment due date, your legal name or LLC and contact info, client billing details, itemized scope/hours, and clear payment instructions (ACH, wire, or card link).",
  },
  {
    q: "Are my client invoice details uploaded to a server?",
    a: "No. Everything stays 100% inside your local browser session and optional localStorage draft cache.",
  },
];

export const metadata: Metadata = {
  title: "Free Invoice Generator & PDF Maker (No Sign-Up, Daily Use)",
  description:
    "Create clean, itemized freelance and small-business PDF invoices in seconds. Auto-calculates discounts and tax, saves drafts locally, and exports crisp PDFs with zero watermarks.",
  keywords: [
    "free invoice generator",
    "free invoice maker no sign up",
    "free invoice template pdf",
    "invoicing software for freelancers",
    "invoicing software for side hustle",
    "daily invoice generator",
  ],
  alternates: { canonical: "/tools/free-invoice-generator" },
};

export default function FreeInvoiceGeneratorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
            { name: "Free Invoice Generator", url: PAGE_URL },
          ]),
          buildToolAppSchema({
            name: "Free Freelance Invoice Generator",
            description:
              "Create, save locally, and print PDF invoices with zero watermarks.",
            url: PAGE_URL,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <ToolPageHero
        eyebrow="Daily Operations · Instant PDF Export"
        title="Free Invoice Generator & Template Builder"
        description="Build professional client invoices in seconds with automatic subtotals, taxes, local draft saving, and clean one-click Print-to-PDF formatting."
        icon="invoice"
        color="violet"
        visualId="invoice-docs"
        hideOnPrint
      />

      <FreeInvoiceGenerator />

      <AdSlot slotId="invoice-below-tool" format="horizontal" />

      <ToolEditorialSection
        methodologyTitle="Freelance Invoicing Best Practices for Faster Payouts"
        sections={[
          {
            heading: "Set Net-7 or Net-14 Terms Instead of Net-30",
            body: [
              "Solo freelancers and side-hustle owners are not banks. Unless an enterprise procurement department mandates Net-30, setting 'Due in 14 days' (Net-14) or 'Due upon receipt' cuts unpaid receivables dramatically.",
            ],
            bullets: [
              "Use sequential invoice numbers (e.g., INV-2026-001) for clean bookkeeping.",
              "Itemize deliverables clearly so client accounts payable approves without follow-up emails.",
              "Deposit every invoice payment into a dedicated business checking account.",
            ],
          },
          {
            heading: "Keep Copies for Schedule C Audit Readiness",
            body: [
              "Exporting a PDF copy of every sent invoice gives you a timestamped revenue trail that reconciles cleanly against bank deposits and Form 1099-NEC statements at year-end.",
            ],
          },
        ]}
        faqs={FAQS}
        relatedLinks={[
          {
            title: "1099 & Self-Employment Tax Calculator",
            href: "/tools/self-employment-tax-calculator",
            tag: "Tax Tool",
          },
          {
            title: "Freelance Rate & Upwork/Fiverr Fee Calculator",
            href: "/tools/freelance-rate-calculator",
            tag: "Pricing",
          },
          {
            title: "How to Get an EIN & Business Bank Account",
            href: "/guides/business-bank-account-and-ein-checklist",
            tag: "Guide",
          },
        ]}
      />
    </div>
  );
}
