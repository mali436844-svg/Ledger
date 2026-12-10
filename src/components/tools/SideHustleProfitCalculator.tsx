"use client";

import { useMemo, useState } from "react";
import { Clock, Flag, Sparkles, TrendingUp, Wallet } from "lucide-react";
import {
  calculateSideHustleProfit,
  SIDE_HUSTLE_NICHES,
} from "@/lib/data/side-hustles";
import { formatCurrencyExact, formatCurrencyWhole } from "@/lib/format";
import { useToolEntities } from "@/lib/use-tool-controller";
import { DynamicToolController } from "@/components/DynamicToolController";
import {
  MobileViewToggle,
  type MobileViewMode,
} from "@/components/MobileViewToggle";

interface SideHustleEntities {
  slug: string;
  startupCost: number;
  monthlyFixedCost: number;
  pricePerUnit: number;
  unitsPerMonth: number;
  grossMarginPct: number;
  hoursPerWeek: number;
  taxReservePct: number;
}

interface SideHustleProfitCalculatorProps {
  initialSlug?: string;
}

export function SideHustleProfitCalculator({
  initialSlug = "web-design",
}: SideHustleProfitCalculatorProps) {
  const [mobileMode, setMobileMode] = useState<MobileViewMode>("both");

  const initialNiche = useMemo(
    () =>
      SIDE_HUSTLE_NICHES.find((n) => n.slug === initialSlug) ??
      SIDE_HUSTLE_NICHES[0],
    [initialSlug]
  );

  const defaults = useMemo<SideHustleEntities>(
    () => ({
      slug: initialNiche.slug,
      startupCost: initialNiche.defaultStartupCost,
      monthlyFixedCost: initialNiche.defaultMonthlyFixedCost,
      pricePerUnit: initialNiche.defaultPricePerUnit,
      unitsPerMonth: initialNiche.defaultUnitsPerMonth,
      grossMarginPct: initialNiche.grossMarginPct,
      hoursPerWeek: initialNiche.defaultHoursPerWeek,
      taxReservePct: 25,
    }),
    [initialNiche]
  );

  const {
    entities,
    setEntities,
    updateEntity,
    resetEntities,
    clearEntities,
    scenarios,
    saveScenario,
    loadScenario,
    deleteScenario,
    copyShareUrl,
    statusNotice,
    hydratedFromUrl,
    hasBlankState,
  } = useToolEntities<SideHustleEntities>({
    toolKey: `side-hustle-${initialNiche.slug}`,
    defaults,
    blankState: {
      startupCost: 0,
      monthlyFixedCost: 0,
      unitsPerMonth: 0,
    },
  });

  const selected =
    SIDE_HUSTLE_NICHES.find((n) => n.slug === entities.slug) ??
    SIDE_HUSTLE_NICHES[0];

  const applyNicheDefaults = (nextSlug: string) => {
    const n = SIDE_HUSTLE_NICHES.find((x) => x.slug === nextSlug);
    if (!n) return;
    setEntities({
      slug: n.slug,
      startupCost: n.defaultStartupCost,
      monthlyFixedCost: n.defaultMonthlyFixedCost,
      pricePerUnit: n.defaultPricePerUnit,
      unitsPerMonth: n.defaultUnitsPerMonth,
      grossMarginPct: n.grossMarginPct,
      hoursPerWeek: n.defaultHoursPerWeek,
      taxReservePct: 25,
    });
  };

  const result = useMemo(
    () => calculateSideHustleProfit(entities),
    [entities]
  );

  return (
    <div>
      <DynamicToolController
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
          <div className="border-b border-slate-100 pb-3.5">
            <h2 className="text-lg font-bold text-slate-900">
              Side-Hustle Unit Economics
            </h2>
            <p className="text-[11px] font-medium text-slate-500">
              24 real-world business presets
            </p>
          </div>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700 sm:text-sm">
              Business Model (24 Presets)
            </span>
            <select
              value={entities.slug}
              onChange={(e) => applyNicheDefaults(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-indigo-600 focus:outline-none"
            >
              {SIDE_HUSTLE_NICHES.map((n) => (
                <option key={n.slug} value={n.slug}>
                  {n.name} ({n.category})
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Startup Cost ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={50}
                value={entities.startupCost}
                onChange={(e) =>
                  updateEntity("startupCost", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Monthly Fixed Costs ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={25}
                value={entities.monthlyFixedCost}
                onChange={(e) =>
                  updateEntity("monthlyFixedCost", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Price per Unit ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                step={10}
                value={entities.pricePerUnit}
                onChange={(e) =>
                  updateEntity("pricePerUnit", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                {selected.unitLabel}
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                value={entities.unitsPerMonth}
                onChange={(e) =>
                  updateEntity("unitsPerMonth", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Margin (%)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={5}
                max={100}
                value={entities.grossMarginPct}
                onChange={(e) =>
                  updateEntity("grossMarginPct", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-2.5 py-2 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Hrs / Wk
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={70}
                value={entities.hoursPerWeek}
                onChange={(e) =>
                  updateEntity("hoursPerWeek", Number(e.target.value) || 1)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-2.5 py-2 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Tax %
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={45}
                value={entities.taxReservePct}
                onChange={(e) =>
                  updateEntity("taxReservePct", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-2.5 py-2 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div
          className={`space-y-5 lg:col-span-7 ${
            mobileMode === "inputs" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold tracking-wide text-indigo-800 uppercase">
                  Monthly Net
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <Wallet className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyWhole(result.monthlyNetTakeHome)}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-indigo-800 tabular-nums sm:text-xs">
                After {formatCurrencyWhole(result.estimatedMonthlyTaxReserve)}{" "}
                tax reserve
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                  Hourly Net
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
                  <Clock className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyExact(result.effectiveHourlyNet)}/hr
              </p>
              <p className="mt-1 text-[11px] leading-snug text-slate-500 sm:text-xs">
                At {entities.hoursPerWeek} hrs/week
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                  Break-Even
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Flag className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {result.breakEvenMonths === null
                  ? "Unprofitable"
                  : `${result.breakEvenMonths} mo`}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-slate-500 tabular-nums sm:text-xs">
                Recovers {formatCurrencyWhole(entities.startupCost)} upfront
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                  Year-1 Profit
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <TrendingUp className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyWhole(result.year1NetProfit)}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-slate-500 sm:text-xs">
                12-mo net minus startup cost
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <Sparkles className="h-4 w-4 text-indigo-600" />
                {selected.name} — Market Benchmark
              </h3>
              <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                First Dollar: {selected.timeToFirstDollar}
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
              Typical startup range:{" "}
              <strong className="font-bold text-slate-900 tabular-nums">
                {formatCurrencyWhole(selected.startupCostLow)} –{" "}
                {formatCurrencyWhole(selected.startupCostHigh)}
              </strong>{" "}
              · Typical monthly earnings:{" "}
              <strong className="font-bold text-slate-900 tabular-nums">
                {selected.earningsRangeMonthly}
              </strong>
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
              {selected.keyToolsAndCosts.map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3.5 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
              <strong className="text-slate-800">
                Tax &amp; Insurance Note:
              </strong>{" "}
              {selected.taxAndInsuranceNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
