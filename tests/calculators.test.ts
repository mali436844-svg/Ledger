import test from "node:test";
import assert from "node:assert/strict";
import { calculateSelfEmploymentTax } from "../src/lib/calculators/tax.ts";
import { calculateFreelanceRate } from "../src/lib/calculators/freelance.ts";
import {
  calculateBusinessLoan,
  compareDebtStrategies,
} from "../src/lib/calculators/loan-debt.ts";
import { calculateSCorpVsLlcSavings } from "../src/lib/data/llc-states.ts";
import { calculateSideHustleProfit } from "../src/lib/data/side-hustles.ts";
import { calculateStartupRunway } from "../src/lib/calculators/runway.ts";
import { calculateProfitMargin } from "../src/lib/calculators/margin.ts";
import { calculateAiStackCost } from "../src/lib/calculators/ai-stack.ts";
import { calculateQuarterlySafeHarbor } from "../src/lib/calculators/quarterly.ts";

test("Self-employment tax calculation applies 92.35% net factor and half-SE deduction", () => {
  const res = calculateSelfEmploymentTax({
    gross1099Income: 60_000,
    businessExpenses: 10_000,
    w2Income: 0,
    filingStatus: "single",
    stateTaxRatePct: 5,
    applyQbiDeduction: true,
    mileageMiles: 0,
    homeOfficeSqFt: 0,
  });

  assert.equal(res.netScheduleCProfit, 50_000);
  // 50,000 * 0.9235 = 46,175; 46,175 * 0.153 = 7,064.775
  assert.ok(Math.abs(res.totalSelfEmploymentTax - 7064.775) < 0.05);
  assert.ok(Math.abs(res.halfSeDeduction - 3532.3875) < 0.05);
  assert.ok(res.qbiDeduction > 0);
  assert.ok(res.quarterlyEstimatedPayment > 0);
  assert.equal(res.stateIncomeTax, 2500);
});

test("Self-employment tax respects W-2 Social Security wage base cap", () => {
  const res = calculateSelfEmploymentTax({
    gross1099Income: 40_000,
    businessExpenses: 0,
    w2Income: 184_500,
    filingStatus: "single",
    stateTaxRatePct: 0,
    applyQbiDeduction: false,
  });

  assert.equal(res.socialSecurityTax, 0);
  assert.ok(res.medicareTax > 0);
});

test("Freelance rate calculator computes Upwork and Fiverr parity markups", () => {
  const res = calculateFreelanceRate({
    targetAnnualNetIncome: 80_000,
    monthlyBusinessExpenses: 250,
    estimatedTaxBufferPct: 25,
    billableHoursPerWeek: 30,
    weeksOffPerYear: 4,
    nonBillableAdminPct: 20,
  });

  assert.ok(res.minimumHourlyRate > 60);
  const direct = res.platformComparisons.find((p) =>
    p.platform.includes("Direct Client")
  );
  const fiverr = res.platformComparisons.find((p) =>
    p.platform.includes("Fiverr")
  );
  assert.ok(direct && fiverr);
  assert.ok(Math.abs(fiverr.grossChargePerHour * 0.8 - direct.grossChargePerHour) < 0.01);
});

test("Business loan and Debt Snowball vs Avalanche comparison", () => {
  const loan = calculateBusinessLoan({
    principal: 25_000,
    annualInterestRatePct: 9,
    termMonths: 36,
    originationFeePct: 2,
  });
  assert.ok(loan.monthlyPayment > 790 && loan.monthlyPayment < 800);
  assert.equal(loan.originationFeeAmount, 500);

  const debt = compareDebtStrategies(
    [
      { id: "1", name: "Small Card", balance: 2000, aprPct: 12, minPayment: 60 },
      { id: "2", name: "High APR Card", balance: 6000, aprPct: 24, minPayment: 180 },
    ],
    200
  );
  assert.ok(debt.avalanche.totalInterestPaid <= debt.snowball.totalInterestPaid);
  assert.ok(debt.avalanche.monthsToPayoff > 0);
});

test("S-Corp vs LLC and Side Hustle Break-even calculations", () => {
  const scorpLow = calculateSCorpVsLlcSavings(35_000);
  assert.equal(scorpLow.recommendSCorp, false);

  const scorpHigh = calculateSCorpVsLlcSavings(120_000, 45, 2200);
  assert.equal(scorpHigh.recommendSCorp, true);
  assert.ok(scorpHigh.netAnnualSavingsWithSCorp > 4000);

  const hustle = calculateSideHustleProfit({
    startupCost: 1500,
    monthlyFixedCost: 150,
    pricePerUnit: 300,
    unitsPerMonth: 10,
    grossMarginPct: 80,
    hoursPerWeek: 10,
    taxReservePct: 25,
  });
  assert.equal(hustle.monthlyGrossRevenue, 3000);
  assert.equal(hustle.breakEvenMonths, 1);
});

test("Startup runway calculator models burn, growth, and zero-cash runway", () => {
  const res = calculateStartupRunway({
    cashBalance: 50_000,
    monthlyExpenses: 10_000,
    monthlyRevenue: 0,
    monthlyRevenueGrowthPct: 0,
    monthlyExpenseGrowthPct: 0,
    plannedOneTimeSpend: 0,
  });
  assert.equal(res.initialNetBurn, 10_000);
  assert.equal(res.runwayMonths, 5);
  assert.equal(res.projection.length, 12);

  const alive = calculateStartupRunway({
    cashBalance: 100_000,
    monthlyExpenses: 8_000,
    monthlyRevenue: 10_000,
    monthlyRevenueGrowthPct: 5,
    monthlyExpenseGrowthPct: 0,
    plannedOneTimeSpend: 0,
  });
  assert.equal(alive.runwayMonths, null);
  assert.equal(alive.breakEvenMonth, 0);
});

test("Profit margin calculator computes Stripe fee, markup, and break-even units", () => {
  const res = calculateProfitMargin({
    unitCost: 20,
    sellingPrice: 50,
    processor: "stripe",
    monthlyFixedCosts: 500,
    monthlyUnitsSold: 40,
  });
  // Stripe fee = 50 * 0.029 + 0.30 = 1.75
  assert.ok(Math.abs(res.paymentFeePerUnit - 1.75) < 0.001);
  assert.ok(Math.abs(res.netProfitPerUnit - 28.25) < 0.001);
  assert.equal(res.grossMarginPct, 60);
  assert.equal(res.markupPct, 150);
  assert.equal(res.breakEvenUnits, Math.ceil(500 / 28.25));
});

test("AI stack optimizer and Quarterly Safe Harbor planner compute accurate targets", () => {
  const stack = calculateAiStackCost({
    selectedIds: ["assistant", "automation"],
    teamSeats: 2,
    hourlyValue: 50,
    annualBillingDiscountPct: 0,
  });
  // Standard = 25*2 + 49 = 99; Lean = 6*2 + 12 = 24; Savings = 75/mo
  assert.equal(stack.standardMonthlyTotal, 99);
  assert.equal(stack.leanMonthlyTotal, 24);
  assert.equal(stack.monthlySavings, 75);
  assert.equal(stack.annualSavings, 900);

  const q = calculateQuarterlySafeHarbor({
    estimatedCurrentYearTotalTax: 20_000,
    priorYearTotalTax: 12_000,
    priorYearAgi: 160_000,
    expectedW2Withholding: 3_200,
  });
  // Prior AGI > 150k -> 110% of 12,000 = 13,200 vs 90% of 20,000 = 18,000 -> min is 13,200
  assert.equal(q.priorYearSafeHarborPct, 110);
  assert.equal(q.recommendedSafeHarborTarget, 13_200);
  assert.equal(q.remainingEstimatedTaxDue, 10_000);
  assert.equal(q.perQuarterPayment, 2_500);
  assert.equal(q.schedule.length, 4);
});
