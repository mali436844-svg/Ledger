"use client";

import { useMemo, useState } from "react";
import { CalendarClock, Percent, TrendingUp, Wallet } from "lucide-react";
import {
  calculateSelfEmploymentTax,
  IRS_2026,
  type FilingStatus,
} from "@/lib/calculators/tax";
import { formatCurrencyWhole, formatPercent } from "@/lib/format";
import { useToolEntities, type ToolPreset } from "@/lib/use-tool-controller";
import { DynamicToolController } from "@/components/DynamicToolController";
import {
  MobileViewToggle,
  type MobileViewMode,
} from "@/components/MobileViewToggle";

interface TaxEntities {
  gross1099Income: number;
  businessExpenses: number;
  w2Income: number;
  filingStatus: FilingStatus;
  stateTaxRatePct: number;
  applyQbiDeduction: boolean;
  mileageMiles: number;
  homeOfficeSqFt: number;
}

const DEFAULT_TAX_ENTITIES: TaxEntities = {
  gross1099Income: 55000,
  businessExpenses: 6500,
  w2Income: 40000,
  filingStatus: "single",
  stateTaxRatePct: 5,
  applyQbiDeduction: true,
  mileageMiles: 1200,
  homeOfficeSqFt: 120,
};

const BLANK_TAX_ENTITIES: Partial<TaxEntities> = {
  gross1099Income: 0,
  businessExpenses: 0,
  w2Income: 0,
  mileageMiles: 0,
  homeOfficeSqFt: 0,
};

const TAX_PRESETS: ToolPreset<TaxEntities>[] = [
  {
    id: "side-hustle",
    label: "$25k Side Hustle",
    values: { gross1099Income: 25000, businessExpenses: 2500, w2Income: 55000 },
  },
  {
    id: "freelancer",
    label: "$55k Freelancer",
    values: { gross1099Income: 55000, businessExpenses: 6500, w2Income: 40000 },
  },
  {
    id: "fulltime-1099",
    label: "$120k Full-Time 1099",
    values: { gross1099Income: 120000, businessExpenses: 14000, w2Income: 0 },
  },
];

const STATE_PRESETS = [
  { label: "0% (TX, FL, WA, NV, WY, TN)", value: 0 },
  { label: "2.5% (Arizona)", value: 2.5 },
  { label: "3.07% (Pennsylvania)", value: 3.07 },
  { label: "4.4% (Colorado / Flat Avg)", value: 4.4 },
  { label: "4.95% (Illinois / NC / MA ~5%)", value: 5 },
  { label: "6.5% (New York / NJ Avg)", value: 6.5 },
  { label: "9.3% (California Middle)", value: 9.3 },
];

export function SelfEmploymentTaxCalculator() {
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
  } = useToolEntities<TaxEntities>({
    toolKey: "self-employment-tax-calculator",
    defaults: DEFAULT_TAX_ENTITIES,
    blankState: BLANK_TAX_ENTITIES,
    presets: TAX_PRESETS,
  });

  const result = useMemo(
    () => calculateSelfEmploymentTax(entities),
    [entities]
  );

  return (
    <div>
      <DynamicToolController
        presets={TAX_PRESETS}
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
        {/* Inputs Panel */}
        <div
          className={`space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5 ${
            mobileMode === "results" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                2026 Income &amp; Write-Offs
              </h2>
              <p className="text-[11px] font-medium text-slate-500">
                IRS {IRS_2026.mileageRatePerMile * 100}¢/mi · $5/sq ft office
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                Gross 1099 / Side-Hustle Revenue ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={500}
                value={entities.gross1099Income}
                onChange={(e) =>
                  updateEntity("gross1099Income", Number(e.target.value) || 0)
                }
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                Direct Business Expenses ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={250}
                value={entities.businessExpenses}
                onChange={(e) =>
                  updateEntity("businessExpenses", Number(e.target.value) || 0)
                }
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  Business Miles
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={100}
                  value={entities.mileageMiles}
                  onChange={(e) =>
                    updateEntity("mileageMiles", Number(e.target.value) || 0)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
                />
                <span className="mt-1 block text-[11px] text-slate-500 tabular-nums">
                  = {formatCurrencyWhole(result.mileageDeduction)} deduction
                </span>
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  Home Office (sq ft)
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={300}
                  step={10}
                  value={entities.homeOfficeSqFt}
                  onChange={(e) =>
                    updateEntity(
                      "homeOfficeSqFt",
                      Math.min(300, Math.max(0, Number(e.target.value) || 0))
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
                />
                <span className="mt-1 block text-[11px] text-slate-500 tabular-nums">
                  = {formatCurrencyWhole(result.homeOfficeDeduction)} ($5/sq ft)
                </span>
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                W-2 Day-Job Income ($ — Optional)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={1000}
                value={entities.w2Income}
                onChange={(e) =>
                  updateEntity("w2Income", Number(e.target.value) || 0)
                }
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
              />
              <span className="mt-1 block text-xs text-slate-500 tabular-nums">
                Stacks tax brackets &amp; caps Social Security at{" "}
                {formatCurrencyWhole(IRS_2026.ssWageBase)}.
              </span>
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                  Filing Status
                </span>
                <select
                  value={entities.filingStatus}
                  onChange={(e) =>
                    updateEntity(
                      "filingStatus",
                      e.target.value as FilingStatus
                    )
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium focus:border-indigo-600 focus:outline-none"
                >
                  <option value="single">Single</option>
                  <option value="mfj">Married Filing Jointly</option>
                  <option value="hoh">Head of Household</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                  State Tax Rate (%)
                </span>
                <select
                  value={
                    STATE_PRESETS.some(
                      (s) => s.value === entities.stateTaxRatePct
                    )
                      ? entities.stateTaxRatePct
                      : "custom"
                  }
                  onChange={(e) => {
                    if (e.target.value !== "custom") {
                      updateEntity("stateTaxRatePct", Number(e.target.value));
                    }
                  }}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium focus:border-indigo-600 focus:outline-none"
                >
                  {STATE_PRESETS.map((p) => (
                    <option key={p.label} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                  <option value="custom">Custom rate</option>
                </select>
              </label>
            </div>

            <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <div>
                <span className="block text-sm font-semibold text-slate-800">
                  Apply 20% QBI Deduction
                </span>
                <span className="text-xs text-slate-500">
                  Section 199A pass-through business deduction
                </span>
              </div>
              <input
                type="checkbox"
                checked={entities.applyQbiDeduction}
                onChange={(e) =>
                  updateEntity("applyQbiDeduction", e.target.checked)
                }
                className="h-4 w-4 shrink-0 accent-indigo-600"
              />
            </label>
          </div>
        </div>

        {/* Results Panel */}
        <div
          className={`space-y-5 lg:col-span-7 ${
            mobileMode === "inputs" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold tracking-wide text-indigo-800 uppercase">
                  Quarterly 1040-ES
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <CalendarClock className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyWhole(result.quarterlyEstimatedPayment)}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-indigo-800 sm:text-xs">
                Apr 15, Jun 15, Sep 15, Jan 15
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                  Net 1099 Take-Home
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Wallet className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyWhole(result.netTakeHome1099)}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-slate-500 tabular-nums sm:text-xs">
                After {formatCurrencyWhole(result.totalTaxOn1099)} est. tax
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                  Effective Tax Rate
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Percent className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {formatPercent(result.effectiveRateOn1099Pct)}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-slate-500 tabular-nums sm:text-xs">
                On {formatCurrencyWhole(result.netScheduleCProfit)} net profit
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                  W-2 Equivalent
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                  <TrendingUp className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyWhole(result.w2EquivalentSalary)}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-slate-500 sm:text-xs">
                After employer FICA &amp; benefits
              </p>
            </div>
          </div>

          {/* Detailed Breakdown Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h3 className="text-base font-bold text-slate-900">
              IRS Schedule SE &amp; Income Tax Breakdown
            </h3>
            <dl className="mt-4 divide-y divide-slate-100 text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-600">
                  Gross 1099 / Side-Hustle Revenue
                </dt>
                <dd className="font-sans font-bold text-slate-900 tabular-nums">
                  {formatCurrencyWhole(result.gross1099Income)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-600">
                  Total Write-Offs (Expenses + Mileage + Office)
                </dt>
                <dd className="font-sans font-bold text-emerald-700 tabular-nums">
                  -{formatCurrencyWhole(result.totalDeductions)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="font-semibold text-slate-800">
                  Net Schedule C Profit
                </dt>
                <dd className="font-sans font-extrabold text-slate-900 tabular-nums">
                  {formatCurrencyWhole(result.netScheduleCProfit)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-600">
                  Social Security Tax (12.4% on 92.35% net)
                </dt>
                <dd className="font-sans font-semibold text-slate-900 tabular-nums">
                  {formatCurrencyWhole(result.socialSecurityTax)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-600">
                  Medicare Tax (2.9% + Additional if over threshold)
                </dt>
                <dd className="font-sans font-semibold text-slate-900 tabular-nums">
                  {formatCurrencyWhole(
                    result.medicareTax + result.additionalMedicareTax
                  )}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-600">
                  Half-SE Tax Deduction + QBI (20%) Deduction
                </dt>
                <dd className="font-sans font-semibold text-emerald-700 tabular-nums">
                  -
                  {formatCurrencyWhole(
                    result.halfSeDeduction + result.qbiDeduction
                  )}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-600">
                  Incremental Federal Income Tax on 1099
                </dt>
                <dd className="font-sans font-semibold text-slate-900 tabular-nums">
                  {formatCurrencyWhole(result.incrementalFederalTaxOn1099)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-600">
                  Estimated State Income Tax ({entities.stateTaxRatePct}%)
                </dt>
                <dd className="font-sans font-semibold text-slate-900 tabular-nums">
                  {formatCurrencyWhole(result.stateIncomeTax)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 pt-3 text-base">
                <dt className="font-bold text-slate-900">
                  Total Annual Estimated 1099 Tax
                </dt>
                <dd className="font-sans font-extrabold text-indigo-700 tabular-nums">
                  {formatCurrencyWhole(result.totalTaxOn1099)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
