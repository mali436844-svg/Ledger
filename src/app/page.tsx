import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CORE_TOOLS, SITE_CONFIG } from "@/lib/site-config";
import { STATE_LLC_DATA } from "@/lib/data/llc-states";
import { SIDE_HUSTLE_NICHES } from "@/lib/data/side-hustles";
import { EDITORIAL_GUIDES } from "@/lib/data/guides";
import { formatCurrencyExact } from "@/lib/format";
import {
  HomeSearchBar,
  type SearchableEntry,
} from "@/components/HomeSearchBar";
import { HomeToolsHub } from "@/components/HomeToolsHub";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title:
    "DailyLedger — Free Daily Invoice, Expense, Margin & 1099 Tax Tools",
  description:
    "Daily browser-private tools for freelancers, small businesses, and startups: free PDF invoice & quote makers, daily expense tracker, profit margin & Stripe fee calculator, 1099 tax estimator, and 20-state LLC guides.",
  keywords: [
    "daily expense tracker",
    "free invoice generator",
    "profit margin calculator",
    "1099 tax calculator",
    "freelance rate calculator",
    "quote generator pdf",
    "startup runway calculator",
    "llc filing fee calculator",
  ],
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const searchEntries: SearchableEntry[] = [
    ...CORE_TOOLS.map((t) => ({
      title: t.title,
      href: t.href,
      category: `${t.category} · ${t.badge}`,
      keywords: t.keywords.join(" "),
    })),
    ...STATE_LLC_DATA.map((s) => ({
      title: `${s.name} (${s.abbr}) LLC Filing Fee — ${formatCurrencyExact(s.filingFee)}`,
      href: `/llc-costs/${s.slug}`,
      category: "State LLC Guide",
      keywords: `${s.name} llc filing fee how to start an llc in ${s.name}`,
    })),
    ...SIDE_HUSTLE_NICHES.map((n) => ({
      title: `${n.name} Startup Costs & Profit`,
      href: `/side-hustles/${n.slug}`,
      category: `Side Hustle · ${n.category}`,
      keywords: `${n.name} startup costs earnings`,
    })),
    ...EDITORIAL_GUIDES.map((g) => ({
      title: g.title,
      href: `/guides/${g.slug}`,
      category: `Guide · ${g.category}`,
      keywords: g.targetKeywords.join(" "),
    })),
  ];

  return (
    <div>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
            description: SITE_CONFIG.description,
            potentialAction: {
              "@type": "SearchAction",
              target: `${SITE_CONFIG.url}/tools?q={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
            email: SITE_CONFIG.email,
          },
        ]}
      />

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-white via-indigo-50/30 to-slate-50 px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-800">
            12 Free Daily Tools · 20 State LLC Schedules · Zero Sign-Ups
          </span>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Every Daily Finance, Invoice &amp; Tax Tool{" "}
            <span className="text-indigo-700">in One Fast Workspace</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Create clean PDF invoices &amp; quotes, log daily deductions, check
            profit margins &amp; Stripe fees, estimate 1099 taxes, and compare
            state LLC costs—100% browser-private and free forever.
          </p>

          <HomeSearchBar entries={searchEntries} />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/tools/free-invoice-generator"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700"
            >
              Create Free PDF Invoice
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools/expense-deduction-tracker"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Log Daily Expenses
            </Link>
            <Link
              href="/tools/self-employment-tax-calculator"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Calculate 1099 Taxes
            </Link>
            <Link
              href="/tools/profit-margin-markup-calculator"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Profit Margin &amp; Fees
            </Link>
          </div>
        </div>
      </section>

      {/* Filterable 12-Tool Grid (Image 1 inspired) */}
      <HomeToolsHub />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <AdSlot slotId="home-mid-leaderboard" format="horizontal" />
      </div>

      {/* Programmatic SEO Clusters: 20 State LLC Fees + 24 Side Hustles */}
      <section className="border-y border-slate-200 bg-white px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900">
                State LLC Filing Fee Guides (Top 20)
              </h2>
              <Link
                href="/llc-costs"
                className="text-xs font-bold text-indigo-700 hover:underline"
              >
                Compare All 20 →
              </Link>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Exact initial filing fee, annual report renewal, and S-Corp
              break-even math by state.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {STATE_LLC_DATA.slice(0, 12).map((st) => (
                <Link
                  key={st.slug}
                  href={`/llc-costs/${st.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-800"
                >
                  <span>{st.name}</span>
                  <span className="font-semibold text-slate-500 tabular-nums">
                    {formatCurrencyExact(st.filingFee)}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900">
                Side-Hustle Startup Cost Models (24 Niches)
              </h2>
              <Link
                href="/side-hustles"
                className="text-xs font-bold text-indigo-700 hover:underline"
              >
                Explore All 24 →
              </Link>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Check realistic launch budgets, margins, and monthly earnings
              before you start.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {SIDE_HUSTLE_NICHES.slice(0, 12).map((n) => (
                <Link
                  key={n.slug}
                  href={`/side-hustles/${n.slug}`}
                  className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-800"
                >
                  {n.name.replace(" Business", "")}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Guides & Quality Trust Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
              Deep Research &amp; Playbooks
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Guides for Taxes, Banking &amp; Startup Setup
            </h2>
          </div>
          <Link
            href="/guides"
            className="text-sm font-bold text-indigo-700 hover:underline"
          >
            All Guides →
          </Link>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {EDITORIAL_GUIDES.slice(0, 3).map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-indigo-400"
            >
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                {guide.category}
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-indigo-700">
                {guide.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {guide.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-12 grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
            <div>
              <p className="text-sm font-bold text-slate-900">
                Transparent IRS &amp; State Math
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Every tax bracket, 92.35% SE factor, and state filing fee is
                openly documented alongside each tool.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
            <div>
              <p className="text-sm font-bold text-slate-900">
                Zero Accounts or Paywalls
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Save invoice &amp; quote drafts and daily expenses right in your
                browser with instant CSV, ICS, and PDF export.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
            <div>
              <p className="text-sm font-bold text-slate-900">
                Built for Speed &amp; SEO Clarity
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Pre-rendered static routes for instant mobile &amp; desktop
                loads, zero layout shift, and crisp responsive tables.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
