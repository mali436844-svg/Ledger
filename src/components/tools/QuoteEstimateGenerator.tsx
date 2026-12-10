"use client";

import { useState, useSyncExternalStore } from "react";
import { Plus, Printer, RotateCcw, Save, Trash2 } from "lucide-react";
import { formatCurrencyExact } from "@/lib/format";
import { trackEvent } from "@/lib/analytics";
import {
  MobileViewToggle,
  type MobileViewMode,
} from "@/components/MobileViewToggle";

interface QuoteLine {
  id: string;
  deliverable: string;
  qty: number;
  rate: number;
}

interface QuoteState {
  quoteNumber: string;
  issueDate: string;
  validUntil: string;
  depositPct: number;
  taxPct: number;
  fromName: string;
  fromEmail: string;
  clientName: string;
  clientEmail: string;
  scopeNotes: string;
  items: QuoteLine[];
}

const STORAGE_KEY = "dailyledger_quote_draft_v1";
const LEGACY_STORAGE_KEY = "founderkit_quote_draft_v1";

const DEFAULT_QUOTE: QuoteState = {
  quoteNumber: "QTE-2026-104",
  issueDate: "2026-12-07",
  validUntil: "2026-12-28",
  depositPct: 50,
  taxPct: 0,
  fromName: "Northbound Studio LLC",
  fromEmail: "proposals@northbound.example",
  clientName: "Peakline SaaS Inc.",
  clientEmail: "founders@peakline.example",
  scopeNotes:
    "Includes 2 rounds of revisions and full source-file handoff upon final milestone sign-off. 50% deposit reserves your sprint start date.",
  items: [
    {
      id: "q-1",
      deliverable: "Landing Page Architecture & Conversion Copy",
      qty: 1,
      rate: 2200,
    },
    {
      id: "q-2",
      deliverable: "Technical SEO Schema & Speed Optimization",
      qty: 1,
      rate: 850,
    },
  ],
};

let cachedRaw: string | null = null;
let cachedParsed: QuoteState | null = null;

function subscribeStorage(cb: () => void) {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
}

function getSnapshot(): QuoteState | null {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = null;
      return null;
    }
    const parsed = JSON.parse(raw) as QuoteState;
    cachedParsed = parsed && Array.isArray(parsed.items) ? parsed : null;
    return cachedParsed;
  } catch {
    return null;
  }
}

function getServerSnapshot(): QuoteState | null {
  return null;
}

export function QuoteEstimateGenerator() {
  const stored = useSyncExternalStore(
    subscribeStorage,
    getSnapshot,
    getServerSnapshot
  );
  const [draft, setDraft] = useState<QuoteState | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [mobileMode, setMobileMode] = useState<MobileViewMode>("both");

  const quote = draft ?? stored ?? DEFAULT_QUOTE;
  const setQuote = (next: QuoteState | ((prev: QuoteState) => QuoteState)) => {
    setDraft((prev) => {
      const base = prev ?? stored ?? DEFAULT_QUOTE;
      return typeof next === "function" ? next(base) : next;
    });
  };

  const subtotal = quote.items.reduce(
    (sum, item) => sum + item.qty * item.rate,
    0
  );
  const taxAmount = subtotal * (quote.taxPct / 100);
  const total = subtotal + taxAmount;
  const depositDue = total * (quote.depositPct / 100);

  const handleSave = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quote));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2000);
    } catch {
      // Ignore storage errors
    }
  };

  const handlePrint = () => {
    trackEvent("export", "/tools/quote-estimate-generator", "quote-pdf");
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <Save className="h-4 w-4 text-indigo-600" />
            {savedNotice ? "Saved Draft!" : "Save Browser Draft"}
          </button>
          <button
            type="button"
            onClick={() => setQuote(DEFAULT_QUOTE)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
        >
          <Printer className="h-4 w-4" />
          Download / Print PDF Quote
        </button>
      </div>

      <MobileViewToggle mode={mobileMode} onChange={setMobileMode} />

      <div className="grid gap-6 lg:grid-cols-12">
        <div
          className={`space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5 print:hidden ${
            mobileMode === "results" ? "hidden lg:block" : "block"
          }`}
        >
          <h2 className="text-lg font-bold text-slate-900">
            Proposal & Scope Editor
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Quote #
              </span>
              <input
                type="text"
                value={quote.quoteNumber}
                onChange={(e) =>
                  setQuote((q) => ({ ...q, quoteNumber: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Valid Until
              </span>
              <input
                type="date"
                value={quote.validUntil}
                onChange={(e) =>
                  setQuote((q) => ({ ...q, validUntil: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Your Name / Studio
              </span>
              <input
                type="text"
                value={quote.fromName}
                onChange={(e) =>
                  setQuote((q) => ({ ...q, fromName: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Client Name
              </span>
              <input
                type="text"
                value={quote.clientName}
                onChange={(e) =>
                  setQuote((q) => ({ ...q, clientName: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Deliverables
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuote((q) => ({
                    ...q,
                    items: [
                      ...q.items,
                      {
                        id: `q-${Date.now()}`,
                        deliverable: "New Milestone Deliverable",
                        qty: 1,
                        rate: 500,
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Add Row
              </button>
            </div>
            {quote.items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 items-center gap-2 rounded-xl border border-slate-200 p-2"
              >
                <input
                  type="text"
                  value={item.deliverable}
                  onChange={(e) =>
                    setQuote((q) => ({
                      ...q,
                      items: q.items.map((x) =>
                        x.id === item.id
                          ? { ...x, deliverable: e.target.value }
                          : x
                      ),
                    }))
                  }
                  className="col-span-6 rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
                />
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={(e) =>
                    setQuote((q) => ({
                      ...q,
                      items: q.items.map((x) =>
                        x.id === item.id
                          ? { ...x, qty: Number(e.target.value) || 1 }
                          : x
                      ),
                    }))
                  }
                  className="col-span-2 rounded-lg border border-slate-200 px-2 py-1.5 text-xs tabular-nums"
                />
                <input
                  type="number"
                  min={0}
                  value={item.rate}
                  onChange={(e) =>
                    setQuote((q) => ({
                      ...q,
                      items: q.items.map((x) =>
                        x.id === item.id
                          ? { ...x, rate: Number(e.target.value) || 0 }
                          : x
                      ),
                    }))
                  }
                  className="col-span-3 rounded-lg border border-slate-200 px-2 py-1.5 text-xs tabular-nums"
                />
                <button
                  type="button"
                  aria-label="Remove deliverable"
                  onClick={() =>
                    setQuote((q) => ({
                      ...q,
                      items: q.items.filter((x) => x.id !== item.id),
                    }))
                  }
                  className="col-span-1 flex justify-center text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Upfront Deposit (%)
              </span>
              <input
                type="number"
                min={0}
                max={100}
                value={quote.depositPct}
                onChange={(e) =>
                  setQuote((q) => ({
                    ...q,
                    depositPct: Number(e.target.value) || 0,
                  }))
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Sales Tax (%)
              </span>
              <input
                type="number"
                min={0}
                max={30}
                step={0.5}
                value={quote.taxPct}
                onChange={(e) =>
                  setQuote((q) => ({
                    ...q,
                    taxPct: Number(e.target.value) || 0,
                  }))
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
              />
            </label>
          </div>
        </div>

        {/* Printable Live Preview */}
        <div
          className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7 print:border-0 print:shadow-none ${
            mobileMode === "inputs" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
                Project Estimate / Quote
              </p>
              <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                {quote.fromName}
              </h3>
              <p className="text-xs text-slate-500">{quote.fromEmail}</p>
            </div>
            <div className="text-right text-xs text-slate-600 tabular-nums">
              <p className="text-sm font-bold text-slate-900">
                {quote.quoteNumber}
              </p>
              <p className="mt-1">Issued: {quote.issueDate}</p>
              <p>Valid Until: {quote.validUntil}</p>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Prepared For
            </p>
            <p className="mt-1 text-base font-bold text-slate-900">
              {quote.clientName}
            </p>
            <p className="text-xs text-slate-500">{quote.clientEmail}</p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                  <th className="py-2">Deliverable / Milestone</th>
                  <th className="py-2 text-right">Qty</th>
                  <th className="py-2 text-right">Rate</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quote.items.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 pr-4 font-medium text-slate-800">
                      {item.deliverable}
                    </td>
                    <td className="py-3 text-right tabular-nums text-slate-600">
                      {item.qty}
                    </td>
                    <td className="py-3 text-right tabular-nums text-slate-600">
                      {formatCurrencyExact(item.rate)}
                    </td>
                    <td className="py-3 text-right font-semibold tabular-nums text-slate-900">
                      {formatCurrencyExact(item.qty * item.rate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-col items-end space-y-1.5 border-t border-slate-200 pt-4 text-sm tabular-nums">
            <div className="flex w-56 justify-between text-slate-600">
              <span>Subtotal</span>
              <span>{formatCurrencyExact(subtotal)}</span>
            </div>
            {quote.taxPct > 0 && (
              <div className="flex w-56 justify-between text-slate-600">
                <span>Tax ({quote.taxPct}%)</span>
                <span>{formatCurrencyExact(taxAmount)}</span>
              </div>
            )}
            <div className="flex w-56 justify-between text-base font-extrabold text-slate-900">
              <span>Estimated Total</span>
              <span>{formatCurrencyExact(total)}</span>
            </div>
            <div className="flex w-56 justify-between rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-bold text-indigo-800">
              <span>Deposit ({quote.depositPct}%)</span>
              <span>{formatCurrencyExact(depositDue)}</span>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
            <p className="font-bold text-slate-800">Scope & Terms</p>
            <p className="mt-1">{quote.scopeNotes}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
