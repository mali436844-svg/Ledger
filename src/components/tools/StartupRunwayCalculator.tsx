"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Flame, Rocket, TrendingUp } from "lucide-react";
import { calculateStartupRunway } from "@/lib/calculators/runway";
import {
  formatCurrencyExact,
  formatCurrencyWhole,
  formatSignedCurrency,
} from "@/lib/format";
import { useToolEntities, type ToolPreset } from "@/lib/use-tool-controller";
import { DynamicToolController } from "@/components/DynamicToolController";
import {
  MobileViewToggle,
  type MobileViewMode,
} from "@/components/MobileViewToggle";

interface RunwayEntities {
  cashBalance: number;
  monthlyExpenses: number;
  monthlyRevenue: number;
  monthlyRevenueGrowthPct: number;
  monthlyExpenseGrowthPct: number;
  plannedOneTimeSpend: number;
}

const DEFAULT_RUNWAY: RunwayEntities = {
  cashBalance: 120000,
  monthlyExpenses: 14500,
  monthlyRevenue: 4500,
  monthlyRevenueGrowthPct: 12,
  monthlyExpenseGrowthPct: 2,
  plannedOneTimeSpend: 5000,
};

const RUNWAY_PRESETS: ToolPreset<RunwayEntities>[] = [
  {
    id: "bootstrapped",
    label: "Bootstrapped ($35k)",
    values: { cashBalance: 35000, monthlyExpenses: 4000, monthlyRevenue: 1500 },
  },
  {
    id: "seed",
    label: "Pre-Seed ($120k)",
    values: DEFAULT_RUNWAY,
  },
  {
    id: "growth",
    label: "Growth ($450k)",
    values: { cashBalance: 450000, monthlyExpenses: 32000, monthlyRevenue: 18000 },
  },
];

const SERVER_START_DATE = { year: 2026, monthIndex: 11 };
let cachedClientStartDate: { year: number; monthIndex: number } | null = null;

function subscribeNoop() {
  return () => {};
}

function getClientStartDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  if (
    !cachedClientStartDate ||
    cachedClientStartDate.year !== y ||
    cachedClientStartDate.monthIndex !== m
  ) {
    cachedClientStartDate = { year: y, monthIndex: m };
  }
  return cachedClientStartDate;
}

function getServerStartDate() {
  return SERVER_START_DATE;
}

export function StartupRunwayCalculator() {
  const [mobileMode, setMobileMode] = useState<MobileViewMode>("both");
  const startDate = useSyncExternalStore(
    subscribeNoop,
    getClientStartDate,
    getServerStartDate
  );

  const {
    entities,
    updateEntity,
    resetEntities,
    clearEntities,
    applyPreset,
    scenarios,
    saveScenario,
    loadScenario,
    deleteScenario,
    copyShareUrl,
    statusNotice,
    hydratedFromUrl,
    hasBlankState,
  } = useToolEntities<RunwayEntities>({
    toolKey: "startup-runway-calculator",
    defaults: DEFAULT_RUNWAY,
    blankState: {
      cashBalance: 0,
      monthlyExpenses: 0,
      monthlyRevenue: 0,
      plannedOneTimeSpend: 0,
    },
    presets: RUNWAY_PRESETS,
  });

  const result = useMemo(
    () =>
      calculateStartupRunway({
        ...entities,
        startYear: startDate.year,
        startMonthIndex: startDate.monthIndex,
      }),
    [entities, startDate]
  );

  const maxCashInChart = Math.max(
    1,
    result.effectiveCash,
    ...result.projection.map((r) => r.endingCash)
  );

  return (
    <div>
      <DynamicToolController
        presets={RUNWAY_PRESETS}
        onApplyPreset={applyPreset}
        onResetEntities={resetEntities}
        onClearEntities={clearEntities}
        hasBlankState={hasBlankState}
        onCopyShareUrl={copyShareUrl}
        scenarios={scenarios}
        onSaveScenario={saveScenario}
        onLoadScenario={loadScenario}
        onDeleteScenario={deleteScenario}
        statusNotice={statusNotice}
        hydratedFromUrl={hydratedFromUrl}
      />

      <MobileViewToggle mode={mobileMode} onChange={setMobileMode} />

      <div className="grid gap-6 lg:grid-cols-12">
        <div
          className={`space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5 ${
            mobileMode === "results" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">
              Cash &amp; Burn Inputs
            </h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">
              60-Mo Model
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Current Cash in Bank ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={1000}
                value={entities.cashBalance}
                onChange={(e) =>
                  updateEntity("cashBalance", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-sans text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Planned One-Time Spend ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={500}
                value={entities.plannedOneTimeSpend}
                onChange={(e) =>
                  updateEntity(
                    "plannedOneTimeSpend",
                    Number(e.target.value) || 0
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-sans text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Monthly Burn / OpEx ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={500}
                value={entities.monthlyExpenses}
                onChange={(e) =>
                  updateEntity("monthlyExpenses", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Monthly Revenue / MRR ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={250}
                value={entities.monthlyRevenue}
                onChange={(e) =>
                  updateEntity("monthlyRevenue", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>MRR Growth / Mo</span>
                <span className="text-indigo-700 tabular-nums">
                  {entities.monthlyRevenueGrowthPct}%
                </span>
              </div>
              <input
                type="range"
                min={-10}
                max={35}
                step={1}
                value={entities.monthlyRevenueGrowthPct}
                onChange={(e) =>
                  updateEntity(
                    "monthlyRevenueGrowthPct",
                    Number(e.target.value)
                  )
                }
                className="mt-2.5 w-full accent-indigo-600"
              />
            </label>
            <label className="block">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Expense Growth / Mo</span>
                <span className="text-slate-700 tabular-nums">
                  {entities.monthlyExpenseGrowthPct}%
                </span>
              </div>
              <input
                type="range"
                min={-5}
                max={15}
                step={1}
                value={entities.monthlyExpenseGrowthPct}
                onChange={(e) =>
                  updateEntity(
                    "monthlyExpenseGrowthPct",
                    Number(e.target.value)
                  )
                }
                className="mt-2.5 w-full accent-indigo-600"
              />
            </label>
          </div>
        </div>

        <div
          className={`space-y-5 lg:col-span-7 ${
            mobileMode === "inputs" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            <div className="col-span-2 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:col-span-1 sm:p-5">
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-indigo-800 uppercase">
                <span>Cash Runway</span>
                <Rocket className="h-4 w-4" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
                {result.runwayMonths === null
                  ? "Default Alive"
                  : `${result.runwayMonths} mo`}
              </p>
              <p className="mt-1 text-xs text-indigo-800">
                {result.zeroCashDateLabel}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500 uppercase">
                <span>Net Burn</span>
                <Flame className="h-4 w-4 text-amber-600" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
                {result.initialNetBurn <= 0
                  ? "$0/mo"
                  : `${formatCurrencyWhole(result.initialNetBurn)}/mo`}
              </p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                Gross: {formatCurrencyWhole(result.initialGrossBurn)}/mo
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500 uppercase">
                <span>Break-Even</span>
                <TrendingUp className="h-4 w-4 text-emerald-600" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
                {result.breakEvenMonth === null
                  ? "60+ mo"
                  : result.breakEvenMonth === 0
                    ? "Profitable"
                    : `Month ${result.breakEvenMonth}`}
              </p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                Cash: {formatCurrencyWhole(result.effectiveCash)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h3 className="text-base font-bold text-slate-900">
              12-Month Cash Balance Forecast
            </h3>
            <div className="mt-4 space-y-2.5">
              {result.projection.map((row) => {
                const widthPct = Math.max(
                  2,
                  Math.min(100, (row.endingCash / maxCashInChart) * 100)
                );
                return (
                  <div
                    key={row.month}
                    className="grid grid-cols-12 items-center gap-2 text-xs"
                  >
                    <span className="col-span-2 font-semibold text-slate-700 tabular-nums">
                      {row.label}
                    </span>
                    <div className="col-span-5 h-3 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${
                          row.endingCash > result.initialGrossBurn * 3
                            ? "bg-indigo-600"
                            : row.endingCash > 0
                              ? "bg-amber-500"
                              : "bg-rose-500"
                        }`}
                        style={{
                          width: `${row.endingCash > 0 ? widthPct : 0}%`,
                        }}
                      />
                    </div>
                    <span className="col-span-2 text-right font-medium text-slate-500 tabular-nums">
                      {formatSignedCurrency(row.netCashFlow)}
                    </span>
                    <span className="col-span-3 text-right font-bold text-slate-900 tabular-nums">
                      {formatCurrencyExact(row.endingCash)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
