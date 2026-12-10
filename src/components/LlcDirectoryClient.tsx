"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpDown,
  RotateCcw,
  Search,
} from "lucide-react";
import type { StateLlcInfo } from "@/lib/data/llc-states";
import { formatCurrencyExact } from "@/lib/format";

type SortKey = "name" | "filingFee" | "annualReportFee" | "threeYearTotal";

function computeThreeYearDiyTotal(st: StateLlcInfo): number {
  const yr2 = st.annualFrequency === "Biennial" ? 0 : st.annualReportFee;
  const yr3 = st.annualReportFee;
  return st.filingFee + yr2 + yr3;
}

export function LlcDirectoryClient({ states }: { states: StateLlcInfo[] }) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("name");
  const [sortAsc, setSortAsc] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? states.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.abbr.toLowerCase().includes(q)
        )
      : [...states];

    list.sort((a, b) => {
      let cmp = 0;
      if (sortBy === "name") cmp = a.name.localeCompare(b.name);
      if (sortBy === "filingFee") cmp = a.filingFee - b.filingFee;
      if (sortBy === "annualReportFee")
        cmp = a.annualReportFee - b.annualReportFee;
      if (sortBy === "threeYearTotal")
        cmp = computeThreeYearDiyTotal(a) - computeThreeYearDiyTotal(b);
      return sortAsc ? cmp : -cmp;
    });

    return list;
  }, [states, query, sortBy, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortBy === key) {
      setSortAsc((v) => !v);
    } else {
      setSortBy(key);
      setSortAsc(true);
    }
  };

  const resetFilters = () => {
    setQuery("");
    setSortBy("name");
    setSortAsc(true);
  };

  return (
    <div className="mt-8 space-y-5">
      {/* Search & Sort Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 shadow-xs focus-within:border-indigo-600">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by state name or abbreviation (e.g., Texas, CA)..."
            aria-label="Filter states by name or abbreviation"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-indigo-600 focus:outline-none"
            >
              <option value="name">State (A–Z)</option>
              <option value="filingFee">Initial Filing Fee</option>
              <option value="annualReportFee">Ongoing Annual Fee</option>
              <option value="threeYearTotal">3-Year DIY Total</option>
            </select>
          </label>
          <button
            type="button"
            onClick={() => setSortAsc((v) => !v)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            <span>{sortAsc ? "Low→High" : "High→Low"}</span>
          </button>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Mobile Responsive Cards (< md) */}
      <div className="grid gap-3 md:hidden">
        {filtered.map((st) => {
          const threeYear = computeThreeYearDiyTotal(st);
          return (
            <Link
              key={st.slug}
              href={`/llc-costs/${st.slug}`}
              className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-indigo-400"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  {st.name} ({st.abbr})
                </h2>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                  {st.annualFrequency}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center">
                <div>
                  <p className="text-[10px] font-semibold text-slate-500 uppercase">
                    Year 1 Fee
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums">
                    {formatCurrencyExact(st.filingFee)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-slate-500 uppercase">
                    Ongoing
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums">
                    {formatCurrencyExact(st.annualReportFee)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-slate-500 uppercase">
                    3-Yr Total
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-indigo-700 tabular-nums">
                    {formatCurrencyExact(threeYear)}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
                <span>{st.processingDays}</span>
                <span className="font-bold text-indigo-700">View Guide →</span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Desktop Crisp Aligned Table (md+) */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 uppercase">
              <th className="px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => handleSort("name")}
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                >
                  <span>State</span>
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort("filingFee")}
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                >
                  <span>Filing Fee</span>
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort("annualReportFee")}
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                >
                  <span>Ongoing Fee</span>
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort("threeYearTotal")}
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                >
                  <span>3-Yr DIY Total</span>
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3.5">Frequency</th>
              <th className="px-4 py-3.5">Processing</th>
              <th className="px-5 py-3.5 text-right">Guide</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((st) => {
              const threeYear = computeThreeYearDiyTotal(st);
              return (
                <tr key={st.slug} className="transition hover:bg-indigo-50/30">
                  <td className="px-5 py-3.5 font-bold text-slate-900">
                    <Link
                      href={`/llc-costs/${st.slug}`}
                      className="hover:text-indigo-700"
                    >
                      {st.name} ({st.abbr})
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-slate-900 tabular-nums">
                    {formatCurrencyExact(st.filingFee)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-medium text-slate-700 tabular-nums">
                    {formatCurrencyExact(st.annualReportFee)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-bold text-indigo-700 tabular-nums">
                    {formatCurrencyExact(threeYear)}
                  </td>
                  <td className="px-4 py-3.5 text-xs font-medium text-slate-600">
                    {st.annualFrequency}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-600">
                    {st.processingDays}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Link
                      href={`/llc-costs/${st.slug}`}
                      className="text-xs font-bold text-indigo-700 hover:underline"
                    >
                      Details →
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
