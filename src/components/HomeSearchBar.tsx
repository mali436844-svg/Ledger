"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export interface SearchableEntry {
  title: string;
  href: string;
  category: string;
  keywords: string;
}

export function HomeSearchBar({ entries }: { entries: SearchableEntry[] }) {
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.keywords.toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [entries, query]);

  return (
    <div className="relative mx-auto mt-7 max-w-2xl">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-600/20">
        <Search className="h-5 w-5 shrink-0 text-slate-400" />
        <input
          type="search"
          aria-label="Search calculators, state LLC fees, startup tools, or side hustles"
          placeholder="Search: 1099 tax, runway, invoice PDF, AI stack, Texas LLC, Stripe fees..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />
      </div>

      {matches.length > 0 && (
        <ul className="absolute right-0 left-0 z-30 mt-2 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white p-2 text-left shadow-xl">
          {matches.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => trackEvent("search", item.href, query.trim())}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition hover:bg-indigo-50"
              >
                <div>
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.category}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-indigo-700" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
