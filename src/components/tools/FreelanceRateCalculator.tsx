"use client";

import { useMemo, useState } from "react";
import { Briefcase, DollarSign, TrendingUp } from "lucide-react";
import { calculateFreelanceRate } from "@/lib/calculators/freelance";
import {
  formatCurrencyExact,
  formatCurrencyWhole,
  formatPercent,
} from "@/lib/format";
import { useToolEntities, type ToolPreset } from "@/lib/use-tool-controller";
import { DynamicToolController } from "@/components/DynamicToolController";
import {
  MobileViewToggle,
  type MobileViewMode,
} from "@/components/MobileViewToggle";

interface RateEntities {
  targetAnnualNetIncome: number;
  monthlyBusinessExpenses: number;
  estimatedTaxBufferPct: number;
  billableHoursPerWeek: number;
  weeksOffPerYear: number;
  nonBillableAdminPct: number;
}

const DEFAULT_RATE_ENTITIES: RateEntities = {
  targetAnnualNetIncome: 75000,
  monthlyBusinessExpenses: 250,
  estimatedTaxBufferPct: 27,
  billableHoursPerWeek: 30,
  weeksOffPerYear: 4,
  nonBillableAdminPct: 20,
};

const RATE_PRESETS: ToolPreset<RateEntities>[] = [
  { id: "50k", label: "$50k Goal", values: { targetAnnualNetIncome: 50000 } },
  { id: "75k", label: "$75k Goal", values: { targetAnnualNetIncome: 75000 } },
  { id: "120k", label: "$120k Goal", values: { targetAnnualNetIncome: 120000 } },
];

export function FreelanceRateCalculator() {
  const [mobileMode, setMobileMode] = useState<MobileViewMode>("both");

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
  } = useToolEntities<RateEntities>({
    toolKey: "freelance-rate-calculator",
    defaults: DEFAULT_RATE_ENTITIES,
    blankState: {
      targetAnnualNetIncome: 30000,
      monthlyBusinessExpenses: 0,
      weeksOffPerYear: 0,
      nonBillableAdminPct: 0,
    },
    presets: RATE_PRESETS,
  });

  const result = useMemo(() => calculateFreelanceRate(entities), [entities]);

  return (
    <div>
      <DynamicToolController
        presets={RATE_PRESETS}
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
          <div className="border-b border-slate-100 pb-3.5">
            <h2 className="text-lg font-bold text-slate-900">
              Income &amp; Capacity Inputs
            </h2>
          </div>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700 sm:text-sm">
              Target Annual Take-Home Income ($)
            </span>
            <input
              type="number"
              inputMode="numeric"
              min={5000}
              step={2500}
              value={entities.targetAnnualNetIncome}
              onChange={(e) =>
                updateEntity(
                  "targetAnnualNetIncome",
                  Number(e.target.value) || 0
                )
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Monthly Overhead ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={50}
                value={entities.monthlyBusinessExpenses}
                onChange={(e) =>
                  updateEntity(
                    "monthlyBusinessExpenses",
                    Number(e.target.value) || 0
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Tax Buffer (%)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={10}
                max={50}
                value={entities.estimatedTaxBufferPct}
                onChange={(e) =>
                  updateEntity(
                    "estimatedTaxBufferPct",
                    Number(e.target.value) || 0
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Work Hours / Week
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={5}
                max={70}
                value={entities.billableHoursPerWeek}
                onChange={(e) =>
                  updateEntity(
                    "billableHoursPerWeek",
                    Number(e.target.value) || 1
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Weeks Off / Year
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={20}
                value={entities.weeksOffPerYear}
                onChange={(e) =>
                  updateEntity("weeksOffPerYear", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Unpaid Admin / Pitching Time</span>
              <span className="font-bold text-indigo-700 tabular-nums">
                {entities.nonBillableAdminPct}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={5}
              value={entities.nonBillableAdminPct}
              onChange={(e) =>
                updateEntity("nonBillableAdminPct", Number(e.target.value))
              }
              className="mt-2 w-full accent-indigo-600"
            />
            <span className="mt-1 block text-xs text-slate-500 tabular-nums">
              Effective utilization:{" "}
              {formatPercent(result.effectiveUtilizationPct, 0)} (
              {Math.round(result.annualBillableHours)} billable hrs/yr)
            </span>
          </label>
        </div>

        <div
          className={`space-y-5 lg:col-span-7 ${
            mobileMode === "inputs" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            <div className="col-span-2 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:col-span-1 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold tracking-wide text-indigo-800 uppercase">
                  Min Hourly Rate
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <DollarSign className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyExact(result.minimumHourlyRate)}
              </p>
              <p className="mt-1 text-[11px] text-indigo-800 sm:text-xs">
                Direct ACH baseline
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                  Full Day Rate
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
                  <Briefcase className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                {formatCurrencyWhole(result.recommendedDayRate)}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                7.5-hour project day
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                  Gross Goal
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <TrendingUp className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                {formatCurrencyWhole(result.requiredGrossRevenue)}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                Over {result.annualWorkingWeeks} weeks
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h3 className="text-base font-bold text-slate-900">
              Upwork vs Fiverr vs Direct Client Parity Rates
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              What you must charge per hour on each platform to take home the
              exact same {formatCurrencyExact(result.minimumHourlyRate)}/hr
              before taxes:
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                    <th className="py-2.5">Channel</th>
                    <th className="hidden py-2.5 sm:table-cell">Fee</th>
                    <th className="py-2.5 text-right">Client Pays/hr</th>
                    <th className="py-2.5 text-right">Fee Lost/hr</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {result.platformComparisons.map((row) => (
                    <tr key={row.platform}>
                      <td className="py-3 pr-2 font-semibold text-slate-900">
                        <span>{row.platform}</span>
                        <span className="block text-[11px] font-normal text-slate-500 sm:hidden">
                          {row.feeSummary}
                        </span>
                      </td>
                      <td className="hidden py-3 text-xs text-slate-500 sm:table-cell">
                        {row.feeSummary}
                      </td>
                      <td className="py-3 text-right font-sans font-bold text-slate-900 tabular-nums">
                        {formatCurrencyExact(row.grossChargePerHour)}
                      </td>
                      <td className="py-3 text-right font-sans font-semibold text-rose-600 tabular-nums">
                        -{formatCurrencyExact(row.platformFeePerHour)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
