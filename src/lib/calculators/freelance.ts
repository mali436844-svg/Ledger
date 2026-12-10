export interface FreelanceRateInput {
  targetAnnualNetIncome: number;
  monthlyBusinessExpenses: number;
  estimatedTaxBufferPct: number;
  billableHoursPerWeek: number;
  weeksOffPerYear: number;
  nonBillableAdminPct: number;
}

export interface PlatformFeeComparison {
  platform: string;
  feeSummary: string;
  grossChargePerHour: number;
  platformFeePerHour: number;
  netBeforeTaxPerHour: number;
}

export interface FreelanceRateResult {
  requiredGrossRevenue: number;
  annualWorkingWeeks: number;
  annualBillableHours: number;
  minimumHourlyRate: number;
  recommendedDayRate: number;
  recommendedWeeklyRetainer: number;
  effectiveUtilizationPct: number;
  platformComparisons: PlatformFeeComparison[];
}

export function calculateFreelanceRate(
  input: FreelanceRateInput
): FreelanceRateResult {
  const netTarget = Math.max(0, input.targetAnnualNetIncome);
  const annualExpenses = Math.max(0, input.monthlyBusinessExpenses) * 12;
  const taxRate = Math.max(0, Math.min(55, input.estimatedTaxBufferPct)) / 100;
  const hoursPerWeek = Math.max(1, Math.min(80, input.billableHoursPerWeek));
  const weeksOff = Math.max(0, Math.min(26, input.weeksOffPerYear));
  const adminPct = Math.max(0, Math.min(60, input.nonBillableAdminPct)) / 100;

  // Gross revenue needed so that (Gross - Expenses) * (1 - taxRate) = netTarget
  const preTaxIncomeNeeded = netTarget / Math.max(0.1, 1 - taxRate);
  const requiredGrossRevenue = preTaxIncomeNeeded + annualExpenses;

  const annualWorkingWeeks = Math.max(1, 52 - weeksOff);
  const effectiveUtilizationPct = (1 - adminPct) * 100;
  const effectiveHoursPerWeek = Math.max(1, hoursPerWeek * (1 - adminPct));
  const annualBillableHours = annualWorkingWeeks * effectiveHoursPerWeek;

  const minimumHourlyRate = requiredGrossRevenue / annualBillableHours;
  const recommendedDayRate = minimumHourlyRate * 7.5;
  const recommendedWeeklyRetainer = minimumHourlyRate * effectiveHoursPerWeek;

  // What must you charge on Upwork (10%), Fiverr (20%), vs Direct Stripe (2.9% + $0.30/hr avg invoice) to net minimumHourlyRate?
  const platformComparisons: PlatformFeeComparison[] = [
    {
      platform: "Direct Client (ACH / Wire)",
      feeSummary: "0% platform fee",
      grossChargePerHour: minimumHourlyRate,
      platformFeePerHour: 0,
      netBeforeTaxPerHour: minimumHourlyRate,
    },
    {
      platform: "Direct Card (Stripe ~2.9%)",
      feeSummary: "2.9% processing fee",
      grossChargePerHour: minimumHourlyRate / 0.971,
      platformFeePerHour: minimumHourlyRate / 0.971 - minimumHourlyRate,
      netBeforeTaxPerHour: minimumHourlyRate,
    },
    {
      platform: "Upwork Freelancer",
      feeSummary: "10% flat service fee",
      grossChargePerHour: minimumHourlyRate / 0.9,
      platformFeePerHour: minimumHourlyRate / 0.9 - minimumHourlyRate,
      netBeforeTaxPerHour: minimumHourlyRate,
    },
    {
      platform: "Fiverr Seller",
      feeSummary: "20% marketplace fee",
      grossChargePerHour: minimumHourlyRate / 0.8,
      platformFeePerHour: minimumHourlyRate / 0.8 - minimumHourlyRate,
      netBeforeTaxPerHour: minimumHourlyRate,
    },
  ];

  return {
    requiredGrossRevenue,
    annualWorkingWeeks,
    annualBillableHours,
    minimumHourlyRate,
    recommendedDayRate,
    recommendedWeeklyRetainer,
    effectiveUtilizationPct,
    platformComparisons,
  };
}
