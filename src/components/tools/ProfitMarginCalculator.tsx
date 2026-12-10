"use client";

import { useMemo, useState } from "react";
import { DollarSign, Percent, TrendingUp } from "lucide-react";
import {
  calculateProfitMargin,
  PROCESSOR_FEES,
  type ProcessorKind,
} from "@/lib/calculators/margin";
import {
  formatCurrencyExact,
  formatInteger,
  formatPercent,
  formatSignedCurrency,
} from "@/lib/format";
import { useToolEntities, type ToolPreset } from "@/lib/use-tool-controller";
import { DynamicToolController } from "@/components/DynamicToolController";
import {
  MobileViewToggle,
  type MobileViewMode,
} from "@/components/MobileViewToggle";

interface MarginEntities {
  unitCost: number;
  sellingPrice: number;
  processor: ProcessorKind;
  monthlyFixedCosts: number;
  monthlyUnitsSold: number;
}

const DEFAULT_MARGIN: MarginEntities = {
  unitCost: 18,
  sellingPrice: 49,
  processor: "stripe",
  monthlyFixedCosts: 650,
  monthlyUnitsSold: 60,
};

const MARGIN_PRESETS: ToolPreset<MarginEntities>[] = [
  {
    id: "ecom",
    label: "Ecommerce ($49)",
    values: DEFAULT_MARGIN,
  },
  {
    id: "saas",
    label: "SaaS ($29/mo)",
    values: {
      unitCost: 2,
      sellingPrice: 29,
      processor: "stripe",
      monthlyFixedCosts: 400,
      monthlyUnitsSold: 120,
    },
  },
  {
    id: "b2b",
    label: "B2B ACH ($1,500)",
    values: {
      unitCost: 300,
      sellingPrice: 1500,
      processor: "ach",
      monthlyFixedCosts: 1200,
      monthlyUnitsSold: 6,
    },
  },
];

export function ProfitMarginCalculator() {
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
  } = useToolEntities<MarginEntities>({
    toolKey: "profit-margin-markup-calculator",
    defaults: DEFAULT_MARGIN,
    blankState: {
      unitCost: 0,
      sellingPrice: 0,
      monthlyFixedCosts: 0,
      monthlyUnitsSold: 0,
    },
    presets: MARGIN_PRESETS,
  });

  const result = useMemo(() => calculateProfitMargin(entities), [entities]);

  return (
    <div>
      <DynamicToolController
        presets={MARGIN_PRESETS}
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
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">
              Unit Pricing &amp; Payment Fees
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Unit Cost / COGS ($)
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step={1}
                value={entities.unitCost}
                onChange={(e) =>
                  updateEntity("unitCost", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Selling Price ($)
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step={1}
                value={entities.sellingPrice}
                onChange={(e) =>
                  updateEntity("sellingPrice", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Payment Processor
            </span>
            <select
              value={entities.processor}
              onChange={(e) =>
                updateEntity("processor", e.target.value as ProcessorKind)
              }
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium focus:border-indigo-600 focus:outline-none"
            >
              {(Object.keys(PROCESSOR_FEES) as ProcessorKind[]).map((key) => (
                <option key={key} value={key}>
                  {PROCESSOR_FEES[key].label}
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Monthly Fixed Costs ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={50}
                value={entities.monthlyFixedCosts}
                onChange={(e) =>
                  updateEntity("monthlyFixedCosts", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Units Sold / Month
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={5}
                value={entities.monthlyUnitsSold}
                onChange={(e) =>
                  updateEntity("monthlyUnitsSold", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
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
            <div className="col-span-2 rounded-2xl border border-cyan-200 bg-cyan-50/70 p-4 sm:col-span-1 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-cyan-900 uppercase">
                  Net Profit / Unit
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-600 text-white">
                  <DollarSign className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyExact(result.netProfitPerUnit)}
              </p>
              <p className="mt-1 text-xs text-cyan-900 tabular-nums">
                After {formatCurrencyExact(result.paymentFeePerUnit)} fee
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Net Margin
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                  <Percent className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
                {formatPercent(result.netMarginPct)}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 tabular-nums sm:text-xs">
                Gross: {formatPercent(result.grossMarginPct)} · Markup:{" "}
                {formatPercent(result.markupPct)}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Monthly Net
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <TrendingUp className="h-4 w-4" />
                </span>
              </div>
              <p
                className={`mt-2 font-sans text-2xl font-extrabold tabular-nums sm:text-3xl ${
                  result.monthlyNetProfit >= 0
                    ? "text-emerald-700"
                    : "text-rose-600"
                }`}
              >
                {formatSignedCurrency(result.monthlyNetProfit)}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 tabular-nums sm:text-xs">
                Break-even:{" "}
                {result.breakEvenUnits === null
                  ? "Unprofitable"
                  : `${formatInteger(result.breakEvenUnits)} units/mo`}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h3 className="text-base font-bold text-slate-900">
              Per-Unit Economics Waterfall
            </h3>
            <dl className="mt-4 divide-y divide-slate-100 text-sm">
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-600">Gross Selling Price</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">
                  {formatCurrencyExact(result.sellingPrice)}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-600">Payment Processing Fee</dt>
                <dd className="font-semibold text-rose-600 tabular-nums">
                  -{formatCurrencyExact(result.paymentFeePerUnit)}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-600">Unit Cost (COGS)</dt>
                <dd className="font-semibold text-rose-600 tabular-nums">
                  -{formatCurrencyExact(result.unitCost)}
                </dd>
              </div>
              <div className="flex justify-between py-2.5 font-bold">
                <dt className="text-slate-900">Net Contribution Per Sale</dt>
                <dd className="text-indigo-700 tabular-nums">
                  {formatCurrencyExact(result.netProfitPerUnit)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
