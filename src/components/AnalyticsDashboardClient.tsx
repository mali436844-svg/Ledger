"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Download,
  ExternalLink,
  RotateCcw,
  Search,
  TrendingUp,
  XCircle,
} from "lucide-react";
import {
  getLocalAnalyticsSummary,
  resetLocalAnalytics,
  type LocalAnalyticsStore,
} from "@/lib/analytics";
import { downloadCsvFile } from "@/lib/file-csv";
import { formatInteger } from "@/lib/format";

export interface SeoAuditRow {
  cluster: "Tools" | "LLC States" | "Side Hustles" | "Guides";
  url: string;
  title: string;
  primaryKeyword: string;
  schemas: string[];
}

interface AnalyticsDashboardClientProps {
  siteUrl: string;
  integrations: {
    ga4Configured: boolean;
    gaMeasurementId: string;
    cfAnalyticsConfigured: boolean;
    gscConfigured: boolean;
    bingConfigured: boolean;
    adsenseConfigured: boolean;
  };
  seoRows: SeoAuditRow[];
}

export function AnalyticsDashboardClient({
  siteUrl,
  integrations,
  seoRows,
}: AnalyticsDashboardClientProps) {
  const [store, setStore] = useState<LocalAnalyticsStore>({
    totalPageViews: 0,
    totalToolRuns: 0,
    totalExports: 0,
    totalSearches: 0,
    pageCounts: {},
    recentEvents: [],
  });
  const [clusterFilter, setClusterFilter] = useState<
    "All" | SeoAuditRow["cluster"]
  >("All");
  const [searchFilter, setSearchFilter] = useState("");

  useEffect(() => {
    const sync = () => setStore(getLocalAnalyticsSummary());
    sync();
    window.addEventListener("dailyledger-analytics-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("dailyledger-analytics-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const topPages = useMemo(() => {
    return Object.entries(store.pageCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [store.pageCounts]);

  const filteredSeo = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    return seoRows.filter((row) => {
      if (clusterFilter !== "All" && row.cluster !== clusterFilter) {
        return false;
      }
      if (!q) return true;
      return (
        row.url.toLowerCase().includes(q) ||
        row.title.toLowerCase().includes(q) ||
        row.primaryKeyword.toLowerCase().includes(q)
      );
    });
  }, [seoRows, clusterFilter, searchFilter]);

  const exportSeoCsv = () => {
    downloadCsvFile(
      "dailyledger-seo-url-inventory.csv",
      ["Cluster", "URL", "Title", "Primary Keyword", "Schemas"],
      filteredSeo.map((r) => [
        r.cluster,
        `${siteUrl}${r.url}`,
        r.title,
        r.primaryKeyword,
        r.schemas.join(" | "),
      ])
    );
  };

  return (
    <div className="space-y-8">
      {/* Integration Health Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">
              Google Analytics 4
            </span>
            {integrations.ga4Configured ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <XCircle className="h-4 w-4 text-amber-500" />
            )}
          </div>
          <p className="mt-2 text-base font-extrabold text-slate-900">
            {integrations.ga4Configured
              ? integrations.gaMeasurementId
              : "Ready to Connect"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {integrations.ga4Configured
              ? "Live GA4 script active"
              : integrations.cfAnalyticsConfigured
                ? "Cloudflare Web Analytics active"
                : "Set NEXT_PUBLIC_GA_MEASUREMENT_ID"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">
              Search Console
            </span>
            {integrations.gscConfigured ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <XCircle className="h-4 w-4 text-amber-500" />
            )}
          </div>
          <p className="mt-2 text-base font-extrabold text-slate-900">
            {integrations.gscConfigured ? "Meta Verified" : "Pending Token"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {integrations.gscConfigured
              ? "Google verification tag live"
              : "Set NEXT_PUBLIC_GSC_VERIFICATION"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">
              Sitemap &amp; Robots
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-base font-extrabold text-slate-900 tabular-nums">
            {formatInteger(seoRows.length + 1)} Indexable URLs
          </p>
          <p className="mt-1 text-xs text-slate-500">
            <Link href="/sitemap.xml" className="text-indigo-700 hover:underline">
              /sitemap.xml
            </Link>{" "}
            &amp;{" "}
            <Link href="/robots.txt" className="text-indigo-700 hover:underline">
              /robots.txt
            </Link>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">
              AdSense Ready
            </span>
            {integrations.adsenseConfigured ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <XCircle className="h-4 w-4 text-slate-400" />
            )}
          </div>
          <p className="mt-2 text-base font-extrabold text-slate-900">
            {integrations.adsenseConfigured ? "Publisher Active" : "Optional"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Zero-CLS slots pre-configured
          </p>
        </div>
      </div>

      {/* Live Browser Engagement Telemetry */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <Activity className="h-5 w-5 text-indigo-600" />
              Live Session &amp; Conversion Telemetry
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Tracks page views, tool opens, PDF/CSV/ICS exports, and searches
              locally (and forwards every event to GA4 when connected).
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              resetLocalAnalytics();
              setStore(getLocalAnalyticsSummary());
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Session Log
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Page Views
            </p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
              {formatInteger(store.totalPageViews)}
            </p>
          </div>
          <div className="rounded-xl bg-indigo-50/70 p-4">
            <p className="text-xs font-semibold text-indigo-800 uppercase">
              Tool Sessions
            </p>
            <p className="mt-1 text-2xl font-extrabold text-indigo-900 tabular-nums">
              {formatInteger(store.totalToolRuns)}
            </p>
          </div>
          <div className="rounded-xl bg-emerald-50/70 p-4">
            <p className="text-xs font-semibold text-emerald-800 uppercase">
              PDF / CSV Exports
            </p>
            <p className="mt-1 text-2xl font-extrabold text-emerald-900 tabular-nums">
              {formatInteger(store.totalExports)}
            </p>
          </div>
          <div className="rounded-xl bg-amber-50/70 p-4">
            <p className="text-xs font-semibold text-amber-800 uppercase">
              Search Clicks
            </p>
            <p className="mt-1 text-2xl font-extrabold text-amber-900 tabular-nums">
              {formatInteger(store.totalSearches)}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Top Visited Routes (This Browser)
            </h3>
            {topPages.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Navigate tools and guides to populate live route metrics.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-slate-100 text-xs">
                {topPages.map(([path, count]) => (
                  <li
                    key={path}
                    className="flex items-center justify-between py-2"
                  >
                    <Link
                      href={path}
                      className="font-medium text-indigo-700 hover:underline"
                    >
                      {path}
                    </Link>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-bold text-slate-800 tabular-nums">
                      {count}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Recent Events Stream
            </h3>
            {store.recentEvents.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Events appear here in real time as visitors open tools or export
                files.
              </p>
            ) : (
              <ul className="mt-3 max-h-48 space-y-1.5 overflow-y-auto text-xs">
                {store.recentEvents.slice(0, 12).map((ev, idx) => (
                  <li
                    key={`${ev.timestamp}-${idx}`}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5"
                  >
                    <span className="truncate font-medium text-slate-800">
                      <span className="mr-2 rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800 uppercase">
                        {ev.type}
                      </span>
                      {ev.path}
                    </span>
                    <span className="ml-2 shrink-0 text-[11px] text-slate-400 tabular-nums">
                      {new Date(ev.timestamp).toLocaleTimeString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Google Search Console & SEO Inventory Audit */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <TrendingUp className="h-5 w-5 text-indigo-600" />
              Google Ranking &amp; Keyword Coverage Audit ({seoRows.length}{" "}
              Pages)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Every route includes canonical tags, keyword-targeted H1/title,
              and JSON-LD structured data for rich Google snippets.
            </p>
          </div>
          <button
            type="button"
            onClick={exportSeoCsv}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <Download className="h-3.5 w-3.5" />
            Export SEO Inventory CSV
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(["All", "Tools", "LLC States", "Side Hustles", "Guides"] as const).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setClusterFilter(tab)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    clusterFilter === tab
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-1.5 sm:w-72">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Filter URL or keyword..."
              className="w-full bg-transparent text-xs focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 font-bold text-slate-600 uppercase">
                <th className="px-3 py-2.5">Cluster</th>
                <th className="px-3 py-2.5">URL</th>
                <th className="px-3 py-2.5">Primary Target Keyword</th>
                <th className="px-3 py-2.5">JSON-LD Schemas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSeo.map((row) => (
                <tr key={row.url} className="hover:bg-slate-50/70">
                  <td className="px-3 py-2.5 font-semibold text-slate-700">
                    {row.cluster}
                  </td>
                  <td className="px-3 py-2.5">
                    <Link
                      href={row.url}
                      className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:underline"
                    >
                      <span>{row.url}</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </td>
                  <td className="px-3 py-2.5 text-slate-700">
                    {row.primaryKeyword}
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex flex-wrap gap-1">
                      {row.schemas.map((s) => (
                        <span
                          key={s}
                          className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
