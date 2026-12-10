"use client";

import { useMemo, useState } from "react";
import { Check, Cpu, Sparkles, Wallet } from "lucide-react";
import {
  AI_STACK_CATALOG,
  calculateAiStackCost,
} from "@/lib/calculators/ai-stack";
import { formatCurrencyExact, formatCurrencyWhole } from "@/lib/format";
import { useToolEntities, type ToolPreset } from "@/lib/use-tool-controller";
import { DynamicToolController } from "@/components/DynamicToolController";
import {
  MobileViewToggle,
  type MobileViewMode,
} from "@/components/MobileViewToggle";

interface AiStackEntities {
  selectedIds: string[];
  teamSeats: number;
  hourlyValue: number;
  annualBillingDiscountPct: number;
}

const DEFAULT_AI_STACK: AiStackEntities = {
  selectedIds: ["assistant", "coding", "automation", "meetings"],
  teamSeats: 3,
  hourlyValue: 65,
  annualBillingDiscountPct: 15,
};

const AI_PRESETS: ToolPreset<AiStackEntities>[] = [
  {
    id: "solo",
    label: "Solo Founder (1 seat)",
    values: { selectedIds: ["assistant", "coding", "automation"], teamSeats: 1 },
  },
  {
    id: "small-team",
    label: "Small Team (3 seats)",
    values: DEFAULT_AI_STACK,
  },
  {
    id: "full-stack",
    label: "Growth Team (8 seats)",
    values: {
      selectedIds: AI_STACK_CATALOG.map((i) => i.id),
      teamSeats: 8,
    },
  },
];

export function AiStackCostCalculator() {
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
  } = useToolEntities<AiStackEntities>({
    toolKey: "ai-stack-cost-calculator",
    defaults: DEFAULT_AI_STACK,
    blankState: { selectedIds: [], teamSeats: 1 },
    presets: AI_PRESETS,
  });

  const toggleId = (id: string) => {
    const next = entities.selectedIds.includes(id)
      ? entities.selectedIds.filter((x) => x !== id)
      : [...entities.selectedIds, id];
    updateEntity("selectedIds", next);
  };

  const result = useMemo(
    () => calculateAiStackCost(entities),
    [entities]
  );

  return (
    <div>
      <DynamicToolController
        presets={AI_PRESETS}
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
          className={`space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-6 ${
            mobileMode === "results" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">
              Select Your Startup AI Stack
            </h2>
            <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800">
              2026 Pricing
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Team Seats
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={100}
                value={entities.teamSeats}
                onChange={(e) =>
                  updateEntity("teamSeats", Number(e.target.value) || 1)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Team $/Hr
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={5}
                value={entities.hourlyValue}
                onChange={(e) =>
                  updateEntity("hourlyValue", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Annual Disc %
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={40}
                value={entities.annualBillingDiscountPct}
                onChange={(e) =>
                  updateEntity(
                    "annualBillingDiscountPct",
                    Number(e.target.value) || 0
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums"
              />
            </label>
          </div>

          <div className="space-y-2.5 pt-1">
            {AI_STACK_CATALOG.map((item) => {
              const active = entities.selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleId(item.id)}
                  className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                    active
                      ? "border-indigo-500 bg-indigo-50/50"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold text-indigo-700 uppercase">
                      {item.category}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {item.standardName}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Lean alternative: {item.leanName}
                    </p>
                  </div>
                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      active
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`space-y-5 lg:col-span-6 ${
            mobileMode === "inputs" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Standard Paid
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                  <Wallet className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyExact(result.standardMonthlyTotal)}/mo
              </p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                {formatCurrencyWhole(result.standardMonthlyTotal * 12)}/year
                for {entities.teamSeats} seat
                {entities.teamSeats === 1 ? "" : "s"}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-emerald-800 uppercase">
                  Lean Stack
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <Cpu className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyExact(result.leanMonthlyTotal)}/mo
              </p>
              <p className="mt-1 text-xs font-semibold text-emerald-800 tabular-nums">
                Saves {formatCurrencyWhole(result.annualSavings)}/year
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-indigo-900">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              Productivity &amp; Time ROI Estimate
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-600">Estimated Hours Saved</p>
                <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
                  {result.totalHoursSavedMonthly} hrs/mo
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-600">
                  Implied Team Time Value
                </p>
                <p className="mt-1 text-2xl font-extrabold text-indigo-700 tabular-nums">
                  {formatCurrencyWhole(result.estimatedValueOfTime)}/mo
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Cpu className="h-4 w-4 text-sky-600" />
              Where Startups Overpay Most Often
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
              <li>
                • Paying per-seat AI assistant licenses for light users instead
                of shared API credits.
              </li>
              <li>
                • Running high-task Zapier workflows ($49–$199/mo) when
                self-hosted n8n runs for ~$12/mo.
              </li>
              <li>
                • Overlapping meeting recorders when Google Workspace or Zoom
                already includes transcripts.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
