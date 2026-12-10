export interface BusinessLoanInput {
  principal: number;
  annualInterestRatePct: number;
  termMonths: number;
  originationFeePct: number;
}

export interface BusinessLoanResult {
  monthlyPayment: number;
  totalPayments: number;
  totalInterest: number;
  originationFeeAmount: number;
  netLoanProceeds: number;
  totalCostOfCapital: number;
}

export function calculateBusinessLoan(
  input: BusinessLoanInput
): BusinessLoanResult {
  const principal = Math.max(0, input.principal);
  const months = Math.max(1, Math.round(input.termMonths));
  const monthlyRate = Math.max(0, input.annualInterestRatePct) / 100 / 12;
  const originationFeeAmount =
    principal * (Math.max(0, input.originationFeePct) / 100);

  let monthlyPayment = 0;
  if (monthlyRate === 0) {
    monthlyPayment = principal / months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);
    monthlyPayment = (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayments = monthlyPayment * months;
  const totalInterest = Math.max(0, totalPayments - principal);
  const netLoanProceeds = Math.max(0, principal - originationFeeAmount);
  const totalCostOfCapital = totalInterest + originationFeeAmount;

  return {
    monthlyPayment,
    totalPayments,
    totalInterest,
    originationFeeAmount,
    netLoanProceeds,
    totalCostOfCapital,
  };
}

export interface DebtItem {
  id: string;
  name: string;
  balance: number;
  aprPct: number;
  minPayment: number;
}

export interface DebtStrategySummary {
  strategy: "avalanche" | "snowball";
  monthsToPayoff: number;
  totalInterestPaid: number;
  totalPaid: number;
  payoffOrder: string[];
}

function simulateDebtStrategy(
  items: DebtItem[],
  extraMonthlyPayment: number,
  strategy: "avalanche" | "snowball"
): DebtStrategySummary {
  const debts = items
    .filter((d) => d.balance > 0)
    .map((d) => ({ ...d }));

  if (debts.length === 0) {
    return {
      strategy,
      monthsToPayoff: 0,
      totalInterestPaid: 0,
      totalPaid: 0,
      payoffOrder: [],
    };
  }

  const sortOrder = [...debts].sort((a, b) =>
    strategy === "avalanche" ? b.aprPct - a.aprPct : a.balance - b.balance
  );
  const orderIds = sortOrder.map((d) => d.id);
  const payoffOrder: string[] = [];

  let months = 0;
  let totalInterestPaid = 0;
  let totalPaid = 0;
  const maxMonths = 600; // 50-year safety cap

  while (debts.some((d) => d.balance > 0.01) && months < maxMonths) {
    months++;

    // Accrue monthly interest
    for (const d of debts) {
      if (d.balance <= 0) continue;
      const interest = d.balance * (Math.max(0, d.aprPct) / 100 / 12);
      d.balance += interest;
      totalInterestPaid += interest;
    }

    // Pay minimum on each active debt; freed minimums roll into extra pool
    let availableExtra = Math.max(0, extraMonthlyPayment);
    for (const d of debts) {
      if (d.balance <= 0) {
        availableExtra += Math.max(0, d.minPayment);
        continue;
      }
      const pay = Math.min(d.balance, Math.max(0, d.minPayment));
      d.balance -= pay;
      totalPaid += pay;
      if (d.balance <= 0.01) {
        availableExtra += Math.max(0, d.minPayment) - pay;
        d.balance = 0;
        if (!payoffOrder.includes(d.name)) payoffOrder.push(d.name);
      }
    }

    // Apply extra pool in strategy priority order
    for (const id of orderIds) {
      if (availableExtra <= 0.01) break;
      const target = debts.find((d) => d.id === id);
      if (!target || target.balance <= 0) continue;
      const extraPay = Math.min(target.balance, availableExtra);
      target.balance -= extraPay;
      availableExtra -= extraPay;
      totalPaid += extraPay;
      if (target.balance <= 0.01) {
        target.balance = 0;
        if (!payoffOrder.includes(target.name)) payoffOrder.push(target.name);
      }
    }
  }

  return {
    strategy,
    monthsToPayoff: months,
    totalInterestPaid,
    totalPaid,
    payoffOrder,
  };
}

export function compareDebtStrategies(
  items: DebtItem[],
  extraMonthlyPayment: number
): {
  avalanche: DebtStrategySummary;
  snowball: DebtStrategySummary;
  interestSavedWithAvalanche: number;
} {
  const avalanche = simulateDebtStrategy(items, extraMonthlyPayment, "avalanche");
  const snowball = simulateDebtStrategy(items, extraMonthlyPayment, "snowball");
  return {
    avalanche,
    snowball,
    interestSavedWithAvalanche: Math.max(
      0,
      snowball.totalInterestPaid - avalanche.totalInterestPaid
    ),
  };
}
