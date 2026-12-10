"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  Compass,
  Grid3X3,
  Layers,
  Lock,
  Sparkles,
  Workflow,
} from "lucide-react";
import {
  CORE_TOOLS,
  ECOSYSTEM_SUITES,
  SITE_CONFIG,
} from "@/lib/site-config";
import { ToolBadgeIcon } from "@/components/ToolBadgeIcon";

type MenuId = "all-tools" | "startup-llc" | "suites" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const leftTools = CORE_TOOLS.slice(0, 6);
  const rightTools = CORE_TOOLS.slice(6);

  const startupTools = CORE_TOOLS.filter(
    (t) =>
      t.category === "Startup & Runway" ||
      t.category === "LLC & Formation" ||
      t.category === "AI & Pricing"
  );

  const toggleMenu = (id: Exclude<MenuId, null>) => {
    setOpenMenu((prev) => (prev === id ? null : id));
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur print:hidden"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            onClick={() => {
              setOpenMenu(null);
              setMobileOpen(false);
            }}
            className="flex items-center gap-2.5 text-slate-900 transition hover:opacity-90"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-xs">
              <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5">
                <rect x="4" y="4" width="13" height="13" rx="3.5" fill="#A5B4FC" />
                <rect x="14" y="14" width="14" height="14" rx="3.5" fill="#FFFFFF" />
                <path
                  d="M18 21h6M21 18v6"
                  stroke="#4F46E5"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-base font-extrabold tracking-tight text-slate-900">
                {SITE_CONFIG.name}
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                Daily Business &amp; Tax Tools
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <Link
              href="/tools/self-employment-tax-calculator"
              onClick={() => setOpenMenu(null)}
              className={`rounded-lg px-3 py-2 text-xs font-bold tracking-wide uppercase transition ${
                pathname === "/tools/self-employment-tax-calculator"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              1099 Tax
            </Link>

            <Link
              href="/tools/free-invoice-generator"
              onClick={() => setOpenMenu(null)}
              className={`rounded-lg px-3 py-2 text-xs font-bold tracking-wide uppercase transition ${
                pathname === "/tools/free-invoice-generator"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              Invoice PDF
            </Link>

            <Link
              href="/llc-costs"
              onClick={() => setOpenMenu(null)}
              className={`rounded-lg px-3 py-2 text-xs font-bold tracking-wide uppercase transition ${
                pathname.startsWith("/llc-costs")
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              LLC Costs
            </Link>

            {/* Categorized Dropdown 1 */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("startup-llc")}
                aria-expanded={openMenu === "startup-llc"}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold tracking-wide uppercase transition ${
                  openMenu === "startup-llc"
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span>Startup &amp; AI</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === "startup-llc" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "startup-llc" && (
                <div className="absolute left-0 z-50 mt-2 w-[520px] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="mb-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        Startup &amp; Formation
                      </p>
                      <ul className="space-y-1.5">
                        {startupTools.slice(0, 3).map((tool) => (
                          <li key={tool.href}>
                            <Link
                              href={tool.href}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center gap-2.5 rounded-xl p-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 hover:text-indigo-700"
                            >
                              <ToolBadgeIcon
                                kind={tool.icon}
                                color={tool.color}
                                size="sm"
                              />
                              <span>{tool.shortTitle}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        AI, Margins &amp; Niches
                      </p>
                      <ul className="space-y-1.5">
                        {startupTools.slice(3).map((tool) => (
                          <li key={tool.href}>
                            <Link
                              href={tool.href}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center gap-2.5 rounded-xl p-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 hover:text-indigo-700"
                            >
                              <ToolBadgeIcon
                                kind={tool.icon}
                                color={tool.color}
                                size="sm"
                              />
                              <span>{tool.shortTitle}</span>
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href="/side-hustles"
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center gap-2.5 rounded-xl p-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-50"
                          >
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                              <Sparkles className="h-4 w-4" />
                            </span>
                            <span>24 Side-Hustle Models →</span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Categorized Dropdown 2 */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("all-tools")}
                aria-expanded={openMenu === "all-tools"}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold tracking-wide uppercase transition ${
                  openMenu === "all-tools"
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span>All Tools</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === "all-tools" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "all-tools" && (
                <div className="absolute left-0 z-50 mt-2 w-[560px] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="mb-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        Taxes, Docs &amp; Operations
                      </p>
                      <ul className="space-y-1">
                        {leftTools.map((tool) => (
                          <li key={tool.href}>
                            <Link
                              href={tool.href}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center gap-2.5 rounded-xl p-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 hover:text-indigo-700"
                            >
                              <ToolBadgeIcon
                                kind={tool.icon}
                                color={tool.color}
                                size="sm"
                              />
                              <span>{tool.shortTitle}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        Startup, Pricing &amp; Growth
                      </p>
                      <ul className="space-y-1">
                        {rightTools.map((tool) => (
                          <li key={tool.href}>
                            <Link
                              href={tool.href}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center gap-2.5 rounded-xl p-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 hover:text-indigo-700"
                            >
                              <ToolBadgeIcon
                                kind={tool.icon}
                                color={tool.color}
                                size="sm"
                              />
                              <span>{tool.shortTitle}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-xs text-slate-500">
                      12 browser-private tools · Zero sign-ups
                    </span>
                    <Link
                      href="/tools"
                      onClick={() => setOpenMenu(null)}
                      className="text-xs font-bold text-indigo-700 hover:underline"
                    >
                      Open Full Directory →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Right Controls + Animated Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/tools"
            onClick={() => setOpenMenu(null)}
            className="hidden rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700 sm:inline-flex"
          >
            All 12 Tools
          </Link>

          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => toggleMenu("suites")}
              aria-label="Open DailyLedger product suites and resources"
              aria-expanded={openMenu === "suites"}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                openMenu === "suites"
                  ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Grid3X3 className="h-4 w-4" />
            </button>

            {openMenu === "suites" && (
              <div className="absolute right-0 z-50 mt-2 w-[540px] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
                <div className="grid grid-cols-12 gap-5">
                  <div className="col-span-7 space-y-3">
                    <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                      Other Suites
                    </p>
                    <div className="space-y-2">
                      {ECOSYSTEM_SUITES.map((suite) => (
                        <Link
                          key={suite.name}
                          href={suite.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-slate-50"
                        >
                          <ToolBadgeIcon
                            kind={suite.icon}
                            color={suite.color}
                            size="md"
                          />
                          <div>
                            <p className="text-sm font-bold text-slate-900">
                              {suite.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {suite.subtitle}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <Link
                      href="/tools"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 px-3.5 py-2.5 transition hover:border-indigo-300 hover:bg-indigo-50/40"
                    >
                      <Workflow className="h-4 w-4 shrink-0 text-slate-500" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          Exports &amp; Workflows
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Print-to-PDF, CSV, .ics 1040-ES...
                        </p>
                      </div>
                    </Link>
                  </div>

                  <div className="col-span-5 flex flex-col justify-between border-l border-slate-200 pl-5">
                    <ul className="space-y-2.5 text-sm font-semibold text-slate-800">
                      <li>
                        <Link
                          href="/tools"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-2.5 rounded-lg py-1 transition hover:text-indigo-700"
                        >
                          <Layers className="h-4 w-4 text-slate-500" />
                          <span>Free Forever</span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/privacy-policy"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-2.5 rounded-lg py-1 transition hover:text-indigo-700"
                        >
                          <Lock className="h-4 w-4 text-slate-500" />
                          <span>Browser Security</span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/llc-costs"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-2.5 rounded-lg py-1 transition hover:text-indigo-700"
                        >
                          <Compass className="h-4 w-4 text-slate-500" />
                          <span>20 State LLC Fees</span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/analytics"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-2.5 rounded-lg py-1 transition hover:text-indigo-700"
                        >
                          <BarChart3 className="h-4 w-4 text-indigo-600" />
                          <span>SEO &amp; Traffic</span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/about"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-2.5 rounded-lg py-1 transition hover:text-indigo-700"
                        >
                          <BookOpen className="h-4 w-4 text-slate-500" />
                          <span>About us</span>
                        </Link>
                      </li>
                    </ul>

                    <div className="border-t border-slate-200 pt-3">
                      <Link
                        href="/guides"
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 hover:text-indigo-700"
                      >
                        <ChevronLeft className="h-4 w-4 text-slate-500" />
                        <span>Guides &amp; Help</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Animated Hamburger-to-X Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition active:scale-95 lg:hidden"
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="relative h-4 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded-full bg-slate-800 transition-all duration-300 ease-out ${
                  mobileOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute top-1.5 left-0 block h-0.5 w-5 rounded-full bg-slate-800 transition-all duration-200 ${
                  mobileOpen ? "scale-x-0 opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded-full bg-slate-800 transition-all duration-300 ease-out ${
                  mobileOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Smooth Slide-Down Mobile Drawer */}
      <div
        className={`grid transition-all duration-300 ease-out lg:hidden ${
          mobileOpen
            ? "grid-rows-[1fr] border-t border-slate-200 opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav
          aria-label="Mobile navigation"
          className="overflow-hidden bg-white"
        >
          <div
            className={`px-4 py-4 transition-transform duration-300 ease-out ${
              mobileOpen ? "translate-y-0" : "-translate-y-2"
            }`}
          >
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {CORE_TOOLS.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 transition hover:bg-indigo-50/60"
                >
                  <ToolBadgeIcon
                    kind={tool.icon}
                    color={tool.color}
                    size="sm"
                  />
                  <span>{tool.shortTitle}</span>
                </Link>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
              <Link
                href="/llc-costs"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800"
              >
                LLC Costs (20 States)
              </Link>
              <Link
                href="/side-hustles"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800"
              >
                24 Side Hustles
              </Link>
              <Link
                href="/guides"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800"
              >
                Guides
              </Link>
              <Link
                href="/analytics"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700"
              >
                SEO &amp; Traffic
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
