export interface QuarterlyPlannerInput {
  estimatedCurrentYearTotalTax: number;
  priorYearTotalTax: number;
  priorYearAgi: number;
  expectedW2Withholding: number;
}

export interface QuarterlyScheduleRow {
  quarter: "Q1" | "Q2" | "Q3" | "Q4";
  periodCovered: string;
  dueDateLabel: string;
  dueDateIso: string;
  installmentAmount: number;
}

export interface QuarterlyPlannerResult {
  priorYearSafeHarborPct: 100 | 110;
  priorYearSafeHarborTarget: number;
  currentYearSafeHarborTarget: number;
  recommendedSafeHarborTarget: number;
  remainingEstimatedTaxDue: number;
  perQuarterPayment: number;
  monthlyTaxSetAside: number;
  requiresQuarterlyPayments: boolean;
  schedule: QuarterlyScheduleRow[];
}

export function calculateQuarterlySafeHarbor(
  input: QuarterlyPlannerInput
): QuarterlyPlannerResult {
  const currentTotal = Math.max(0, input.estimatedCurrentYearTotalTax);
  const priorTotal = Math.max(0, input.priorYearTotalTax);
  const priorAgi = Math.max(0, input.priorYearAgi);
  const w2Withholding = Math.max(0, input.expectedW2Withholding);

  const priorYearSafeHarborPct: 100 | 110 = priorAgi > 150_000 ? 110 : 100;
  const priorYearSafeHarborTarget =
    Math.round(priorTotal * (priorYearSafeHarborPct / 100) * 100) / 100;
  const currentYearSafeHarborTarget =
    Math.round(currentTotal * 0.9 * 100) / 100;

  const recommendedSafeHarborTarget =
    priorTotal > 0
      ? Math.min(currentYearSafeHarborTarget, priorYearSafeHarborTarget)
      : currentYearSafeHarborTarget;

  const remainingEstimatedTaxDue = Math.max(
    0,
    recommendedSafeHarborTarget - w2Withholding
  );
  const requiresQuarterlyPayments =
    Math.max(0, currentTotal - w2Withholding) >= 1000 &&
    remainingEstimatedTaxDue > 0;

  const perQuarterPayment = requiresQuarterlyPayments
    ? remainingEstimatedTaxDue / 4
    : 0;
  const monthlyTaxSetAside = remainingEstimatedTaxDue / 12;

  const schedule: QuarterlyScheduleRow[] = [
    {
      quarter: "Q1",
      periodCovered: "Jan 1 – Mar 31, 2026",
      dueDateLabel: "April 15, 2026",
      dueDateIso: "20260415",
      installmentAmount: perQuarterPayment,
    },
    {
      quarter: "Q2",
      periodCovered: "Apr 1 – May 31, 2026",
      dueDateLabel: "June 15, 2026",
      dueDateIso: "20260615",
      installmentAmount: perQuarterPayment,
    },
    {
      quarter: "Q3",
      periodCovered: "Jun 1 – Aug 31, 2026",
      dueDateLabel: "September 15, 2026",
      dueDateIso: "20260915",
      installmentAmount: perQuarterPayment,
    },
    {
      quarter: "Q4",
      periodCovered: "Sep 1 – Dec 31, 2026",
      dueDateLabel: "January 15, 2027",
      dueDateIso: "20270115",
      installmentAmount: perQuarterPayment,
    },
  ];

  return {
    priorYearSafeHarborPct,
    priorYearSafeHarborTarget,
    currentYearSafeHarborTarget,
    recommendedSafeHarborTarget,
    remainingEstimatedTaxDue,
    perQuarterPayment,
    monthlyTaxSetAside,
    requiresQuarterlyPayments,
    schedule,
  };
}
