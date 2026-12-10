export interface RunwayInput {
  cashBalance: number;
  monthlyExpenses: number;
  monthlyRevenue: number;
  monthlyRevenueGrowthPct: number;
  monthlyExpenseGrowthPct: number;
  plannedOneTimeSpend: number;
  startYear?: number;
  startMonthIndex?: number;
}

export interface RunwayMonthRow {
  month: number;
  label: string;
  revenue: number;
  expenses: number;
  netCashFlow: number;
  endingCash: number;
}

export interface RunwayResult {
  effectiveCash: number;
  initialGrossBurn: number;
  initialNetBurn: number;
  runwayMonths: number | null; // null = infinite / cash-flow positive before running out
  breakEvenMonth: number | null;
  zeroCashDateLabel: string;
  projection: RunwayMonthRow[];
}

export function calculateStartupRunway(input: RunwayInput): RunwayResult {
  const effectiveCash = Math.max(
    0,
    input.cashBalance - Math.max(0, input.plannedOneTimeSpend)
  );
  let rev = Math.max(0, input.monthlyRevenue);
  let exp = Math.max(0, input.monthlyExpenses);
  const revGrowth = Math.max(-20, Math.min(50, input.monthlyRevenueGrowthPct)) / 100;
  const expGrowth = Math.max(-20, Math.min(30, input.monthlyExpenseGrowthPct)) / 100;

  const initialGrossBurn = exp;
  const initialNetBurn = exp - rev;

  let cash = effectiveCash;
  let runwayMonths: number | null = null;
  let breakEvenMonth: number | null = rev >= exp ? 0 : null;
  const projection: RunwayMonthRow[] = [];

  const baseYear = input.startYear ?? 2026;
  const baseMonthIndex = input.startMonthIndex ?? 11;
  const maxSimMonths = 60;

  for (let m = 1; m <= maxSimMonths; m++) {
    rev = rev * (1 + revGrowth);
    exp = exp * (1 + expGrowth);
    const netCashFlow = rev - exp;
    const prevCash = cash;
    cash = cash + netCashFlow;

    if (breakEvenMonth === null && netCashFlow >= 0) {
      breakEvenMonth = m;
    }

    if (runwayMonths === null && cash <= 0 && prevCash > 0) {
      // Fractional month interpolation for precision
      const shortfallFraction = prevCash / Math.max(1, -netCashFlow);
      runwayMonths = Number((m - 1 + shortfallFraction).toFixed(1));
    } else if (runwayMonths === null && effectiveCash <= 0 && netCashFlow < 0) {
      runwayMonths = 0;
    }

    if (m <= 12) {
      const future = new Date(baseYear, baseMonthIndex + m, 1);
      const label = future.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      });
      projection.push({
        month: m,
        label,
        revenue: rev,
        expenses: exp,
        netCashFlow,
        endingCash: Math.max(0, cash),
      });
    }
  }

  let zeroCashDateLabel = "Cash-Flow Positive (Default Alive)";
  if (runwayMonths !== null) {
    const wholeMonths = Math.round(runwayMonths);
    const zeroDate = new Date(baseYear, baseMonthIndex + wholeMonths, 1);
    zeroCashDateLabel = zeroDate.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  }

  return {
    effectiveCash,
    initialGrossBurn,
    initialNetBurn,
    runwayMonths,
    breakEvenMonth,
    zeroCashDateLabel,
    projection,
  };
}
