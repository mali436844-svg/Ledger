import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CORE_TOOLS, SITE_CONFIG } from "@/lib/site-config";
import { ToolBadgeIcon } from "@/components/ToolBadgeIcon";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "All 12 Free Daily Business, Tax & Freelance Tools",
  description:
    "Browse all 12 free DailyLedger tools: PDF invoice & quote builders, daily expense tracker, profit margin & Stripe fees, 1099 tax estimator, startup runway, AI stack optimizer, and 20-state LLC calculator.",
  alternates: { canonical: "/tools" },
};

export default function ToolsDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "Tools", url: `${SITE_CONFIG.url}/tools` },
        ])}
      />
      <div className="max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
          Complete Operations Suite
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          All 12 Free Startup &amp; Freelance Calculators
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Every tool runs instantaneously in your browser with zero sign-up
          walls, zero paywalls, and local draft saving.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CORE_TOOLS.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <ToolBadgeIcon
                  kind={tool.icon}
                  color={tool.color}
                  size="md"
                />
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {tool.badge}
                </span>
              </div>
              <h2 className="mt-4 text-base font-bold text-slate-900 group-hover:text-indigo-700">
                {tool.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {tool.description}
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700">
              <span>Open Tool</span>
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
