"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  CORE_TOOLS,
  TOOL_CATEGORIES,
  type ToolCategory,
} from "@/lib/site-config";
import { ToolBadgeIcon } from "@/components/ToolBadgeIcon";

type FilterTab = "All" | "Daily" | ToolCategory;

export function HomeToolsHub() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");

  const visibleTools =
    activeFilter === "All"
      ? CORE_TOOLS
      : activeFilter === "Daily"
        ? CORE_TOOLS.filter((t) => t.cadence === "Daily")
        : CORE_TOOLS.filter((t) => t.category === activeFilter);

  const dailyCount = CORE_TOOLS.filter((t) => t.cadence === "Daily").length;

  return (
    <section
      aria-labelledby="tools-hub-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
            12 Free Browser-Private Calculators &amp; Builders
          </p>
          <h2
            id="tools-hub-heading"
            className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
          >
            Daily Business, Tax &amp; Freelance Tools
          </h2>
        </div>
        <Link
          href="/tools"
          className="text-sm font-bold text-indigo-700 hover:underline"
        >
          View All Tools →
        </Link>
      </div>

      {/* Category & Cadence filter pills */}
      <div
        role="tablist"
        aria-label="Filter tools by frequency or category"
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === "All"}
          onClick={() => setActiveFilter("All")}
          className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
            activeFilter === "All"
              ? "border-slate-900 bg-slate-900 text-white shadow-xs"
              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          All ({CORE_TOOLS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === "Daily"}
          onClick={() => setActiveFilter("Daily")}
          className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
            activeFilter === "Daily"
              ? "border-indigo-600 bg-indigo-600 text-white shadow-xs"
              : "border-indigo-200 bg-indigo-50/70 text-indigo-800 hover:border-indigo-300 hover:bg-indigo-100/70"
          }`}
        >
          Daily Essentials ({dailyCount})
        </button>
        {TOOL_CATEGORIES.map((category) => {
          const isSelected = activeFilter === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(category)}
              className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                isSelected
                  ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 4-column responsive card grid */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleTools.map((tool) => (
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
              <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-indigo-700">
                {tool.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {tool.description}
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700">
              <span>Open Tool</span>
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
