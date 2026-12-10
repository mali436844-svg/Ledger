"use client";

import { useMemo, useState } from "react";
import { Building2, Repeat } from "lucide-react";
import {
  calculateSCorpVsLlcSavings,
  STATE_LLC_DATA,
} from "@/lib/data/llc-states";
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

interface LlcEntities {
  stateSlug: string;
  useRegisteredAgent: boolean;
  annualProfit: number;
  reasonableSalaryPct: number;
}

interface LlcCostCalculatorProps {
  initialStateSlug?: string;
}

const LLC_PRESETS: ToolPreset<LlcEntities>[] = [
  { id: "side-hustle", label: "$45k Side Hustle", values: { annualProfit: 45000 } },
  { id: "scorp-tip", label: "$85k Break-Even", values: { annualProfit: 85000 } },
  { id: "studio", label: "$150k Studio", values: { annualProfit: 150000 } },
];

export function LlcCostCalculator({
  initialStateSlug = "texas",
}: LlcCostCalculatorProps) {
  const [mobileMode, setMobileMode] = useState<MobileViewMode>("both");

  const defaults = useMemo<LlcEntities>(
    () => ({
      stateSlug: initialStateSlug,
      useRegisteredAgent: false,
      annualProfit: 85000,
      reasonableSalaryPct: 50,
    }),
    [initialStateSlug]
  );

  const {
    entities,
    updateEntity,
    resetEntities,
    applyPreset,
    scenarios,
    saveScenario,
    loadScenario,
    deleteScenario,
    copyShareUrl,
    statusNotice,
    hydratedFromUrl,
  } = useToolEntities<LlcEntities>({
    toolKey: `llc-cost-${initialStateSlug}`,
    defaults,
    presets: LLC_PRESETS,
  });

  const selectedState =
    STATE_LLC_DATA.find((s) => s.slug === entities.stateSlug) ??
    STATE_LLC_DATA[0];

  const registeredAgentYearCost = entities.useRegisteredAgent ? 125 : 0;
  const year1Cost = selectedState.filingFee + registeredAgentYearCost;
  const ongoingAnnualCost =
    selectedState.annualReportFee + registeredAgentYearCost;

  const sCorp = useMemo(
    () =>
      calculateSCorpVsLlcSavings(
        entities.annualProfit,
        entities.reasonableSalaryPct,
        2200
      ),
    [entities.annualProfit, entities.reasonableSalaryPct]
  );

  return (
    <div className="space-y-4">
      <DynamicToolController
        presets={LLC_PRESETS}
        onApplyPreset={applyPreset}
        onResetEntities={resetEntities}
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
        {/* State Fee Selector */}
        <div
          className={`space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5 ${
            mobileMode === "results" ? "hidden lg:block" : "block"
          }`}
        >
          <h2 className="text-lg font-bold text-slate-900">
            1. State Formation &amp; Annual Fees
          </h2>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">
              Select State
            </span>
            <select
              value={entities.stateSlug}
              onChange={(e) => updateEntity("stateSlug", e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-indigo-600 focus:outline-none"
            >
              {STATE_LLC_DATA.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name} ({s.abbr}) — {formatCurrencyExact(s.filingFee)}{" "}
                  filing
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
            <div>
              <span className="block text-sm font-semibold text-slate-800">
                Commercial Registered Agent ($125.00/yr)
              </span>
              <span className="text-xs text-slate-500">
                Keeps your home address off public records
              </span>
            </div>
            <input
              type="checkbox"
              checked={entities.useRegisteredAgent}
              onChange={(e) =>
                updateEntity("useRegisteredAgent", e.target.checked)
              }
              className="h-4 w-4 shrink-0 accent-indigo-600"
            />
          </label>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
              <div className="flex items-center justify-between gap-1">
                <p className="text-xs font-bold text-indigo-800 uppercase">
                  Year 1 Setup
                </p>
                <Building2 className="h-4 w-4 text-indigo-600" />
              </div>
              <p className="mt-1 font-sans text-xl font-extrabold text-slate-900 tabular-nums sm:text-2xl">
                {formatCurrencyExact(year1Cost)}
              </p>
              <p className="mt-1 text-[11px] text-slate-600 tabular-nums">
                State fee: {formatCurrencyExact(selectedState.filingFee)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-1">
                <p className="text-xs font-bold text-slate-500 uppercase">
                  Ongoing / Year
                </p>
                <Repeat className="h-4 w-4 text-slate-400" />
              </div>
              <p className="mt-1 font-sans text-xl font-extrabold text-slate-900 tabular-nums sm:text-2xl">
                {formatCurrencyExact(ongoingAnnualCost)}
              </p>
              <p className="mt-1 text-[11px] text-slate-600">
                {selectedState.annualFrequency}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">
              {selectedState.agency}
            </p>
            <p className="mt-1">Processing: {selectedState.processingDays}</p>
            <p className="mt-1">{selectedState.personalIncomeTaxNote}</p>
          </div>
        </div>

        {/* S-Corp vs LLC Tax Simulator */}
        <div
          className={`space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-7 ${
            mobileMode === "inputs" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                2. LLC vs S-Corp Tax Savings Simulator
              </h2>
              <p className="text-xs text-slate-500">
                Compare default Schedule C LLC vs Form 2553 S-Corp election
                (assumes $2,200/yr payroll &amp; tax prep overhead)
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                sCorp.recommendSCorp
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {sCorp.recommendSCorp
                ? "S-Corp Likely Saves Tax"
                : "Standard LLC Usually Better"}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Annual Net Business Profit ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={5000}
                value={entities.annualProfit}
                onChange={(e) =>
                  updateEntity("annualProfit", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <label className="block">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>S-Corp Reasonable W-2 Salary</span>
                <span className="font-bold text-indigo-700 tabular-nums">
                  {entities.reasonableSalaryPct}%
                </span>
              </div>
              <input
                type="range"
                min={35}
                max={75}
                step={5}
                value={entities.reasonableSalaryPct}
                onChange={(e) =>
                  updateEntity("reasonableSalaryPct", Number(e.target.value))
                }
                className="mt-3 w-full accent-indigo-600"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-medium text-slate-500">
                Default LLC SE Tax
              </p>
              <p className="mt-1 font-sans text-xl font-extrabold text-slate-900 tabular-nums">
                {formatCurrencyWhole(sCorp.llcSelfEmploymentTax)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-medium text-slate-500 tabular-nums">
                S-Corp FICA (on{" "}
                {formatCurrencyWhole(sCorp.sCorpReasonableSalary)})
              </p>
              <p className="mt-1 font-sans text-xl font-extrabold text-slate-900 tabular-nums">
                {formatCurrencyWhole(sCorp.sCorpPayrollTax)}
              </p>
            </div>
            <div
              className={`col-span-2 rounded-xl border p-4 sm:col-span-1 ${
                sCorp.netAnnualSavingsWithSCorp > 0
                  ? "border-emerald-200 bg-emerald-50/70"
                  : "border-rose-200 bg-rose-50/60"
              }`}
            >
              <p className="text-xs font-semibold text-slate-700">
                Net Annual Impact
              </p>
              <p className="mt-1 font-sans text-xl font-extrabold text-slate-900 tabular-nums">
                {formatSignedCurrency(sCorp.netAnnualSavingsWithSCorp)}
              </p>
            </div>
          </div>

          <ul className="space-y-1.5 text-xs text-slate-600">
            {selectedState.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
