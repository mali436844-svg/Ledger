import type { Metadata } from "next";
import { CORE_TOOLS, SITE_CONFIG } from "@/lib/site-config";
import { STATE_LLC_DATA } from "@/lib/data/llc-states";
import { SIDE_HUSTLE_NICHES } from "@/lib/data/side-hustles";
import { EDITORIAL_GUIDES } from "@/lib/data/guides";
import {
  AnalyticsDashboardClient,
  type SeoAuditRow,
} from "@/components/AnalyticsDashboardClient";

export const metadata: Metadata = {
  title: "SEO & Traffic Analytics Hub",
  description:
    "Internal SEO audit, Google Analytics 4 connection status, Search Console readiness, and live session telemetry.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AnalyticsPage() {
  const seoRows: SeoAuditRow[] = [
    ...CORE_TOOLS.map((t) => ({
      cluster: "Tools" as const,
      url: t.href,
      title: t.title,
      primaryKeyword: t.keywords[0] ?? t.shortTitle,
      schemas: ["WebApplication", "FAQPage", "BreadcrumbList"],
    })),
    ...STATE_LLC_DATA.map((s) => ({
      cluster: "LLC States" as const,
      url: `/llc-costs/${s.slug}`,
      title: `${s.name} LLC Filing Fee & Annual Cost Guide`,
      primaryKeyword: `${s.name.toLowerCase()} llc filing fee`,
      schemas: ["FAQPage", "BreadcrumbList"],
    })),
    ...SIDE_HUSTLE_NICHES.map((n) => ({
      cluster: "Side Hustles" as const,
      url: `/side-hustles/${n.slug}`,
      title: `${n.name} Startup Costs & Profit`,
      primaryKeyword: `${n.name.replace(" Business", "").toLowerCase()} business startup costs`,
      schemas: ["FAQPage", "BreadcrumbList"],
    })),
    ...EDITORIAL_GUIDES.map((g) => ({
      cluster: "Guides" as const,
      url: `/guides/${g.slug}`,
      title: g.title,
      primaryKeyword: g.targetKeywords[0] ?? g.category,
      schemas: ["Article", "FAQPage", "BreadcrumbList"],
    })),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-8 max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
          Owner Control Center · noindex
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          SEO &amp; Traffic Analytics Hub
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Monitor Google Analytics 4 &amp; Search Console readiness, inspect
          live tool conversions, and audit every keyword-targeted landing page
          for Google ranking.
        </p>
      </header>

      <AnalyticsDashboardClient
        siteUrl={SITE_CONFIG.url}
        integrations={{
          ga4Configured: Boolean(SITE_CONFIG.gaMeasurementId),
          gaMeasurementId: SITE_CONFIG.gaMeasurementId,
          cfAnalyticsConfigured: Boolean(SITE_CONFIG.cfAnalyticsToken),
          gscConfigured: Boolean(SITE_CONFIG.gscVerification),
          bingConfigured: Boolean(SITE_CONFIG.bingVerification),
          adsenseConfigured: Boolean(SITE_CONFIG.adsenseClientId),
        }}
        seoRows={seoRows}
      />
    </div>
  );
}
