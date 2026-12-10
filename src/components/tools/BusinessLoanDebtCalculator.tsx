"use client";

import { useMemo, useState } from "react";
import {
  Flame,
  Landmark,
  Percent,
  Plus,
  Receipt,
  ShieldCheck,
  Snowflake,
  Trash2,
  Wallet,
} from "lucide-react";
import {
  calculateBusinessLoan,
  compareDebtStrategies,
  type DebtItem,
} from "@/lib/calculators/loan-debt";
import { formatCurrencyExact, formatCurrencyWhole } from "@/lib/format";
import { useToolEntities } from "@/lib/use-tool-controller";
import { DynamicToolController } from "@/components/DynamicToolController";
import {
  MobileViewToggle,
  type MobileViewMode,
} from "@/components/MobileViewToggle";

type TabMode = "loan" | "debt" | "emergency";

interface LoanDebtEntities {
  tab: TabMode;
  principal: number;
  aprPct: number;
  termMonths: number;
  originationFeePct: number;
  extraPayment: number;
  debts: DebtItem[];
  monthlyLivingExpenses: number;
  monthlyBusinessFixed: number;
  currentCashReserve: number;
  targetMonths: number;
}

const DEFAULT_LOAN_DEBT: LoanDebtEntities = {
  tab: "loan",
  principal: 35000,
  aprPct: 9.5,
  termMonths: 36,
  originationFeePct: 2,
  extraPayment: 250,
  debts: [
    {
      id: "d1",
      name: "Business Credit Card",
      balance: 4800,
      aprPct: 22.9,
      minPayment: 145,
    },
    {
      id: "d2",
      name: "Equipment Financing",
      balance: 2400,
      aprPct: 11.5,
      minPayment: 110,
    },
    {
      id: "d3",
      name: "Personal Line of Credit",
      balance: 7500,
      aprPct: 15.0,
      minPayment: 220,
    },
  ],
  monthlyLivingExpenses: 3800,
  monthlyBusinessFixed: 450,
  currentCashReserve: 9500,
  targetMonths: 6,
};

export function BusinessLoanDebtCalculator() {
  const [mobileMode, setMobileMode] = useState<MobileViewMode>("both");

  const {
    entities,
    updateEntity,
    resetEntities,
    scenarios,
    saveScenario,
    loadScenario,
    deleteScenario,
    copyShareUrl,
    statusNotice,
    hydratedFromUrl,
  } = useToolEntities<LoanDebtEntities>({
    toolKey: "business-loan-debt-calculator",
    defaults: DEFAULT_LOAN_DEBT,
  });

  const loanResult = useMemo(
    () =>
      calculateBusinessLoan({
        principal: entities.principal,
        annualInterestRatePct: entities.aprPct,
        termMonths: entities.termMonths,
        originationFeePct: entities.originationFeePct,
      }),
    [
      entities.principal,
      entities.aprPct,
      entities.termMonths,
      entities.originationFeePct,
    ]
  );

  const debtComparison = useMemo(
    () => compareDebtStrategies(entities.debts, entities.extraPayment),
    [entities.debts, entities.extraPayment]
  );

  const emergencyTarget =
    (entities.monthlyLivingExpenses + entities.monthlyBusinessFixed) *
    entities.targetMonths;
  const emergencyGap = Math.max(
    0,
    emergencyTarget - entities.currentCashReserve
  );
  const currentRunwayMonths =
    entities.monthlyLivingExpenses + entities.monthlyBusinessFixed > 0
      ? entities.currentCashReserve /
        (entities.monthlyLivingExpenses + entities.monthlyBusinessFixed)
      : 0;

  const updateDebt = (
    id: string,
    field: keyof Omit<DebtItem, "id">,
    value: string | number
  ) => {
    updateEntity(
      "debts",
      entities.debts.map((d) => (d.id === id ? { ...d, [field]: value } : d))
    );
  };

  return (
    <div className="space-y-4">
      <DynamicToolController
        onResetEntities={resetEntities}
        onCopyShareUrl={copyShareUrl}
        scenarios={scenarios}
        onSaveScenario={saveScenario}
        onLoadScenario={loadScenario}
        onDeleteScenario={deleteScenario}
        statusNotice={statusNotice}
        hydratedFromUrl={hydratedFromUrl}
      />

      <div
        role="tablist"
        aria-label="Loan and cashflow calculators"
        className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs"
      >
        {[
          { id: "loan" as const, label: "Business / SBA Loan" },
          { id: "debt" as const, label: "Debt Snowball vs Avalanche" },
          { id: "emergency" as const, label: "Emergency Fund Runway" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={entities.tab === item.id}
            onClick={() => updateEntity("tab", item.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              entities.tab === item.id
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <MobileViewToggle mode={mobileMode} onChange={setMobileMode} />

      {entities.tab === "loan" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div
            className={`space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5 ${
              mobileMode === "results" ? "hidden lg:block" : "block"
            }`}
          >
            <h2 className="text-lg font-bold text-slate-900">Loan Terms</h2>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Loan Amount ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={1000}
                step={1000}
                value={entities.principal}
                onChange={(e) =>
                  updateEntity("principal", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  Interest Rate (APR %)
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={45}
                  step={0.25}
                  value={entities.aprPct}
                  onChange={(e) =>
                    updateEntity("aprPct", Number(e.target.value) || 0)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  Term (Months)
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={3}
                  max={300}
                  step={6}
                  value={entities.termMonths}
                  onChange={(e) =>
                    updateEntity("termMonths", Number(e.target.value) || 1)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Origination / Guarantee Fee (%)
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                max={10}
                step={0.25}
                value={entities.originationFeePct}
                onChange={(e) =>
                  updateEntity(
                    "originationFeePct",
                    Number(e.target.value) || 0
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold text-slate-900 tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
          </div>

          <div
            className={`grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7 ${
              mobileMode === "inputs" ? "hidden lg:grid" : "grid"
            }`}
          >
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-indigo-800 uppercase">
                  Monthly Payment
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <Landmark className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyExact(loanResult.monthlyPayment)}
              </p>
              <p className="mt-1 text-[11px] text-indigo-800 sm:text-xs">
                For {entities.termMonths} months
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Net Disbursed
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Wallet className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {formatCurrencyWhole(loanResult.netLoanProceeds)}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 tabular-nums sm:text-xs">
                After {formatCurrencyWhole(loanResult.originationFeeAmount)} fee
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Total Interest
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Percent className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                {formatCurrencyWhole(loanResult.totalInterest)}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                Over loan lifetime
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Cost of Capital
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-700">
                  <Receipt className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                {formatCurrencyWhole(loanResult.totalCostOfCapital)}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                Interest + origination fee
              </p>
            </div>
          </div>
        </div>
      )}

      {entities.tab === "debt" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div
            className={`space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-6 ${
              mobileMode === "results" ? "hidden lg:block" : "block"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Your Debts</h2>
              <button
                type="button"
                onClick={() =>
                  updateEntity("debts", [
                    ...entities.debts,
                    {
                      id: `d-${Date.now()}`,
                      name: "New Account",
                      balance: 1500,
                      aprPct: 18,
                      minPayment: 50,
                    },
                  ])
                }
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
              >
                <Plus className="h-3.5 w-3.5" /> Add Debt
              </button>
            </div>

            {entities.debts.map((d) => (
              <div
                key={d.id}
                className="grid grid-cols-12 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5"
              >
                <input
                  type="text"
                  aria-label="Debt name"
                  value={d.name}
                  onChange={(e) => updateDebt(d.id, "name", e.target.value)}
                  className="col-span-4 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                />
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="Balance"
                  value={d.balance}
                  onChange={(e) =>
                    updateDebt(d.id, "balance", Number(e.target.value) || 0)
                  }
                  className="col-span-3 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-sans text-xs font-semibold tabular-nums"
                />
                <input
                  type="number"
                  inputMode="decimal"
                  aria-label="APR %"
                  step={0.5}
                  value={d.aprPct}
                  onChange={(e) =>
                    updateDebt(d.id, "aprPct", Number(e.target.value) || 0)
                  }
                  className="col-span-2 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-sans text-xs font-semibold tabular-nums"
                />
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="Min payment"
                  value={d.minPayment}
                  onChange={(e) =>
                    updateDebt(d.id, "minPayment", Number(e.target.value) || 0)
                  }
                  className="col-span-2 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-sans text-xs font-semibold tabular-nums"
                />
                <button
                  type="button"
                  aria-label="Delete debt"
                  onClick={() =>
                    updateEntity(
                      "debts",
                      entities.debts.filter((x) => x.id !== d.id)
                    )
                  }
                  className="col-span-1 flex justify-center text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}

            <label className="block pt-2">
              <span className="text-xs font-semibold text-slate-700">
                Extra Monthly Side-Hustle Payment ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={25}
                value={entities.extraPayment}
                onChange={(e) =>
                  updateEntity("extraPayment", Number(e.target.value) || 0)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-sans text-sm font-semibold tabular-nums focus:border-indigo-600 focus:outline-none"
              />
            </label>
          </div>

          <div
            className={`space-y-4 lg:col-span-6 ${
              mobileMode === "inputs" ? "hidden lg:block" : "block"
            }`}
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-bold text-indigo-800 uppercase">
                    Debt Avalanche
                  </p>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                    <Flame className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums">
                  {debtComparison.avalanche.monthsToPayoff} mo
                </p>
                <p className="mt-1 text-xs text-slate-700 tabular-nums">
                  Interest:{" "}
                  {formatCurrencyWhole(
                    debtComparison.avalanche.totalInterestPaid
                  )}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-bold text-slate-500 uppercase">
                    Debt Snowball
                  </p>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                    <Snowflake className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums">
                  {debtComparison.snowball.monthsToPayoff} mo
                </p>
                <p className="mt-1 text-xs text-slate-700 tabular-nums">
                  Interest:{" "}
                  {formatCurrencyWhole(
                    debtComparison.snowball.totalInterestPaid
                  )}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="text-sm font-semibold text-slate-900">
                Avalanche saves{" "}
                <span className="font-sans font-extrabold text-indigo-700 tabular-nums">
                  {formatCurrencyExact(
                    debtComparison.interestSavedWithAvalanche
                  )}
                </span>{" "}
                in interest compared to Snowball.
              </p>
              <p className="mt-2 text-xs text-slate-600">
                Avalanche payoff sequence:{" "}
                {debtComparison.avalanche.payoffOrder.join(" → ")}
              </p>
            </div>
          </div>
        </div>
      )}

      {entities.tab === "emergency" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div
            className={`space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5 ${
              mobileMode === "results" ? "hidden lg:block" : "block"
            }`}
          >
            <h2 className="text-lg font-bold text-slate-900">
              Freelancer Runway Inputs
            </h2>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Monthly Essential Living Costs ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={100}
                value={entities.monthlyLivingExpenses}
                onChange={(e) =>
                  updateEntity(
                    "monthlyLivingExpenses",
                    Number(e.target.value) || 0
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Monthly Fixed Business Costs ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={50}
                value={entities.monthlyBusinessFixed}
                onChange={(e) =>
                  updateEntity(
                    "monthlyBusinessFixed",
                    Number(e.target.value) || 0
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Current Emergency Cash ($)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={250}
                value={entities.currentCashReserve}
                onChange={(e) =>
                  updateEntity(
                    "currentCashReserve",
                    Number(e.target.value) || 0
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Target Runway (Months)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={24}
                value={entities.targetMonths}
                onChange={(e) =>
                  updateEntity("targetMonths", Number(e.target.value) || 1)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-sans text-sm font-semibold tabular-nums"
              />
            </label>
          </div>

          <div
            className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:col-span-7 ${
              mobileMode === "inputs" ? "hidden lg:grid" : "grid"
            }`}
          >
            <div className="col-span-2 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:col-span-1 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-indigo-800 uppercase">
                  Current Runway
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <ShieldCheck className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums sm:text-3xl">
                {currentRunwayMonths.toFixed(1)} mo
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Target ({entities.targetMonths} mo)
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Wallet className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums">
                {formatCurrencyWhole(emergencyTarget)}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  To Save
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Landmark className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 font-sans text-2xl font-extrabold text-slate-900 tabular-nums">
                {formatCurrencyWhole(emergencyGap)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
