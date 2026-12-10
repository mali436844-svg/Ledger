"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  Car,
  CheckCircle2,
  Download,
  Home,
  PiggyBank,
  Plus,
  Receipt,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { IRS_2026 } from "@/lib/calculators/tax";
import { downloadCsvFile } from "@/lib/file-csv";
import { formatCurrencyExact } from "@/lib/format";
import { trackEvent } from "@/lib/analytics";

type ExpenseCategory =
  | "Software & Subscriptions"
  | "Equipment & Supplies"
  | "Mileage (IRS Standard)"
  | "Home Office"
  | "Marketing & Ads"
  | "Contractors & Fees"
  | "Meals (50% Deductible)";

interface ExpenseEntry {
  id: string;
  date: string;
  description: string;
  category: ExpenseCategory;
  amount: number;
}

const STORAGE_KEY = "dailyledger_expenses_v1";
const LEGACY_STORAGE_KEY = "sololedger_expenses_v1";

const CATEGORIES: ExpenseCategory[] = [
  "Software & Subscriptions",
  "Equipment & Supplies",
  "Mileage (IRS Standard)",
  "Home Office",
  "Marketing & Ads",
  "Contractors & Fees",
  "Meals (50% Deductible)",
];

const INITIAL_ENTRIES: ExpenseEntry[] = [
  {
    id: "exp-1",
    date: "2026-12-01",
    description: "Domain renewal & cloud hosting",
    category: "Software & Subscriptions",
    amount: 42,
  },
  {
    id: "exp-2",
    date: "2026-12-03",
    description: "Client site visit mileage (48 mi @ $0.725)",
    category: "Mileage (IRS Standard)",
    amount: 34.8,
  },
  {
    id: "exp-3",
    date: "2026-12-05",
    description: "Shipping thermal labels & packaging",
    category: "Equipment & Supplies",
    amount: 64.5,
  },
];

let cachedExpRaw: string | null = null;
let cachedExpParsed: ExpenseEntry[] | null = null;

function subscribeExpStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getStoredExpSnapshot(): ExpenseEntry[] | null {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw === cachedExpRaw) return cachedExpParsed;
    cachedExpRaw = raw;
    if (!raw) {
      cachedExpParsed = null;
      return null;
    }
    const parsed = JSON.parse(raw) as ExpenseEntry[];
    cachedExpParsed = Array.isArray(parsed) ? parsed : null;
    return cachedExpParsed;
  } catch {
    return null;
  }
}

function getServerExpSnapshot(): ExpenseEntry[] | null {
  return null;
}

export function ExpenseDeductionTracker() {
  const storedEntries = useSyncExternalStore(
    subscribeExpStorage,
    getStoredExpSnapshot,
    getServerExpSnapshot
  );
  const [localEntries, setLocalEntries] = useState<ExpenseEntry[] | null>(
    null
  );
  const entries = localEntries ?? storedEntries ?? INITIAL_ENTRIES;

  const [date, setDate] = useState("2026-12-07");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>(
    "Software & Subscriptions"
  );
  const [amount, setAmount] = useState("");
  const [milesInput, setMilesInput] = useState(35);
  const [officeSqFt, setOfficeSqFt] = useState(140);
  const [marginalBracketPct, setMarginalBracketPct] = useState(27);

  const persist = (next: ExpenseEntry[]) => {
    setLocalEntries(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!description.trim() || !Number.isFinite(numeric) || numeric <= 0) {
      return;
    }
    const entry: ExpenseEntry = {
      id: `exp-${Date.now()}`,
      date,
      description: description.trim(),
      category,
      amount: numeric,
    };
    persist([entry, ...entries]);
    setDescription("");
    setAmount("");
  };

  const addMileageQuick = () => {
    if (milesInput <= 0) return;
    const ded = Number((milesInput * IRS_2026.mileageRatePerMile).toFixed(2));
    persist([
      {
        id: `exp-${Date.now()}`,
        date,
        description: `Business trip (${milesInput} mi @ $${IRS_2026.mileageRatePerMile}/mi)`,
        category: "Mileage (IRS Standard)",
        amount: ded,
      },
      ...entries,
    ]);
  };

  const addHomeOfficeQuick = () => {
    const capped = Math.min(IRS_2026.homeOfficeMaxSqFt, Math.max(0, officeSqFt));
    if (capped <= 0) return;
    const annual = capped * IRS_2026.homeOfficeRatePerSqFt;
    persist([
      {
        id: `exp-${Date.now()}`,
        date,
        description: `Simplified Home Office (${capped} sq ft annual)`,
        category: "Home Office",
        amount: annual,
      },
      ...entries,
    ]);
  };

  const removeEntry = (id: string) => {
    persist(entries.filter((x) => x.id !== id));
  };

  const resetSampleLedger = () => {
    setLocalEntries(INITIAL_ENTRIES);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const stats = useMemo(() => {
    const totalGross = entries.reduce((sum, e) => sum + e.amount, 0);
    const totalDeductible = entries.reduce(
      (sum, e) =>
        sum +
        (e.category === "Meals (50% Deductible)" ? e.amount * 0.5 : e.amount),
      0
    );
    const estimatedTaxSaved = totalDeductible * (marginalBracketPct / 100);
    const byCat = CATEGORIES.map((cat) => {
      const catTotal = entries
        .filter((e) => e.category === cat)
        .reduce((s, e) => s + e.amount, 0);
      return { cat, total: catTotal };
    }).filter((x) => x.total > 0);

    return { totalGross, totalDeductible, estimatedTaxSaved, byCat };
  }, [entries, marginalBracketPct]);

  const exportCsv = () => {
    trackEvent("export", "/tools/expense-deduction-tracker", "expenses-csv");
    downloadCsvFile(
      `dailyledger-deductions-${date}.csv`,
      ["Date", "Description", "Category", "Amount", "DeductibleAmount"],
      entries.map((e) => {
        const ded =
          e.category === "Meals (50% Deductible)" ? e.amount * 0.5 : e.amount;
        return [
          e.date,
          e.description,
          e.category,
          e.amount.toFixed(2),
          ded.toFixed(2),
        ];
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* KPI Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
              Total Logged
            </p>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <Receipt className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums">
            {formatCurrencyExact(stats.totalGross)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {entries.length} entries saved locally
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold tracking-wide text-indigo-800 uppercase">
              Schedule C Write-Off
            </p>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums">
            {formatCurrencyExact(stats.totalDeductible)}
          </p>
          <p className="mt-1 text-xs text-indigo-800">
            Includes 50% meal limit
          </p>
        </div>

        <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:col-span-1 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
              Est. Tax Saved
            </p>
            <div className="flex items-center gap-1.5">
              <select
                aria-label="Combined marginal tax rate"
                value={marginalBracketPct}
                onChange={(e) => setMarginalBracketPct(Number(e.target.value))}
                className="rounded-lg border border-slate-200 px-2 py-0.5 text-xs"
              >
                <option value={22}>22% combined</option>
                <option value={27}>27% combined</option>
                <option value={32}>32% combined</option>
                <option value={37}>37% combined</option>
              </select>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <PiggyBank className="h-4 w-4" />
              </span>
            </div>
          </div>
          <p className="mt-2 font-sans text-2xl font-extrabold text-emerald-700 tabular-nums">
            {formatCurrencyExact(stats.estimatedTaxSaved)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            SE + Federal income tax offset
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Add Forms */}
        <div className="space-y-5 lg:col-span-5">
          <form
            onSubmit={addExpense}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <h2 className="text-lg font-bold text-slate-900">
              Log Business Expense
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  Date
                </span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  Amount ($)
                </span>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  required
                  placeholder="49.99"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-sans text-sm font-semibold tabular-nums"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Description
              </span>
              <input
                type="text"
                required
                placeholder="e.g., Canva Pro monthly, shipping boxes"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Schedule C Category
              </span>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as ExpenseCategory)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" />
              Add Expense to Ledger
            </button>
          </form>

          {/* Quick IRS Mileage & Home Office Adders */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">
              Quick IRS Deduction Adders
            </h3>

            <div className="flex items-end gap-2">
              <label className="flex-1">
                <span className="flex items-center gap-1 text-xs font-semibold text-slate-700">
                  <Car className="h-3.5 w-3.5 text-indigo-600" />
                  Business Miles (@ ${IRS_2026.mileageRatePerMile}/mi)
                </span>
                <input
                  type="number"
                  min={1}
                  value={milesInput}
                  onChange={(e) => setMilesInput(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-sans text-sm font-semibold tabular-nums"
                />
              </label>
              <button
                type="button"
                onClick={addMileageQuick}
                className="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                + {formatCurrencyExact(milesInput * IRS_2026.mileageRatePerMile)}
              </button>
            </div>

            <div className="flex items-end gap-2">
              <label className="flex-1">
                <span className="flex items-center gap-1 text-xs font-semibold text-slate-700">
                  <Home className="h-3.5 w-3.5 text-indigo-600" />
                  Home Office Sq Ft (max 300)
                </span>
                <input
                  type="number"
                  min={1}
                  max={300}
                  value={officeSqFt}
                  onChange={(e) =>
                    setOfficeSqFt(
                      Math.min(300, Math.max(0, Number(e.target.value) || 0))
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-sans text-sm font-semibold tabular-nums"
                />
              </label>
              <button
                type="button"
                onClick={addHomeOfficeQuick}
                className="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                +{" "}
                {formatCurrencyExact(
                  officeSqFt * IRS_2026.homeOfficeRatePerSqFt
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Ledger + Category Breakdown */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">
                Expense Ledger
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetSampleLedger}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-indigo-600" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={exportCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Download className="h-3.5 w-3.5 text-indigo-600" />
                  Export CSV
                </button>
              </div>
            </div>

            {entries.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                No expenses logged yet. Add your first business deduction on
                the left.
              </p>
            ) : (
              <div className="mt-3 divide-y divide-slate-100">
                {entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">
                        {entry.description}
                      </p>
                      <p className="text-xs text-slate-500">
                        {entry.date} · {entry.category}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="font-sans font-bold text-slate-900 tabular-nums">
                        {formatCurrencyExact(entry.amount)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeEntry(entry.id)}
                        aria-label={`Delete ${entry.description}`}
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {stats.byCat.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900">
                Deductions by Schedule C Category
              </h3>
              <div className="mt-4 space-y-3">
                {stats.byCat.map((item) => {
                  const widthPct =
                    stats.totalGross > 0
                      ? Math.max(6, (item.total / stats.totalGross) * 100)
                      : 0;
                  return (
                    <div key={item.cat} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-700">
                          {item.cat}
                        </span>
                        <span className="font-sans font-semibold text-slate-900 tabular-nums">
                          {formatCurrencyExact(item.total)}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-indigo-600"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
