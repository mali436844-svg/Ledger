import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EDITORIAL_GUIDES } from "@/lib/data/guides";
import { SITE_CONFIG } from "@/lib/site-config";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Freelance Tax, LLC & Side-Hustle Finance Guides (2026)",
  description:
    "Practical, zero-fluff guides on quarterly estimated taxes (1040-ES), Schedule C deductions, LLC vs sole proprietorship, EIN setup, and freelance pricing.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "Guides", url: `${SITE_CONFIG.url}/guides` },
        ])}
      />
      <header className="max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
          Editorial Library · Verified Formulas & Checklists
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Freelance Finance, Tax & Business Formation Guides
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Deep, actionable playbooks paired directly with interactive calculators
          so you never guess on taxes, entity setup, or client pricing.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {EDITORIAL_GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-emerald-500 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                  {guide.category}
                </span>
                <span className="text-slate-500">{guide.readTime}</span>
              </div>
              <h2 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {guide.description}
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
              <span>Read Guide</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>

      <AdSlot slotId="guides-index-bottom" format="horizontal" />
    </div>
  );
}
