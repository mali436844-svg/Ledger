export type FilingStatus = "single" | "mfj" | "hoh";

export interface TaxInput {
  gross1099Income: number;
  businessExpenses: number;
  w2Income: number;
  filingStatus: FilingStatus;
  stateTaxRatePct: number;
  applyQbiDeduction: boolean;
  mileageMiles?: number;
  homeOfficeSqFt?: number;
}

export interface TaxBracketRow {
  rate: number;
  taxableAmount: number;
  taxAmount: number;
}

export interface TaxResult {
  gross1099Income: number;
  totalDeductions: number;
  mileageDeduction: number;
  homeOfficeDeduction: number;
  netScheduleCProfit: number;
  taxableSeBase: number;
  socialSecurityTax: number;
  medicareTax: number;
  additionalMedicareTax: number;
  totalSelfEmploymentTax: number;
  halfSeDeduction: number;
  standardDeduction: number;
  qbiDeduction: number;
  federalTaxableIncome: number;
  federalIncomeTax: number;
  federalTaxOnW2Only: number;
  incrementalFederalTaxOn1099: number;
  stateIncomeTax: number;
  totalTaxOn1099: number;
  quarterlyEstimatedPayment: number;
  effectiveRateOn1099Pct: number;
  netTakeHome1099: number;
  w2EquivalentSalary: number;
  bracketsBreakdown: TaxBracketRow[];
}

// 2026 IRS projected/inflation-adjusted reference parameters
export const IRS_2026 = {
  ssWageBase: 184_500,
  ssRate: 0.124,
  medicareRate: 0.029,
  seNetFactor: 0.9235,
  mileageRatePerMile: 0.725,
  homeOfficeRatePerSqFt: 5,
  homeOfficeMaxSqFt: 300,
  standardDeduction: {
    single: 15_750,
    mfj: 31_500,
    hoh: 23_625,
  } as Record<FilingStatus, number>,
  additionalMedicareThreshold: {
    single: 200_000,
    mfj: 250_000,
    hoh: 200_000,
  } as Record<FilingStatus, number>,
  brackets: {
    single: [
      { upTo: 12_400, rate: 0.10 },
      { upTo: 50_400, rate: 0.12 },
      { upTo: 105_700, rate: 0.22 },
      { upTo: 201_775, rate: 0.24 },
      { upTo: 256_225, rate: 0.32 },
      { upTo: 640_600, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
    mfj: [
      { upTo: 24_800, rate: 0.10 },
      { upTo: 100_800, rate: 0.12 },
      { upTo: 211_400, rate: 0.22 },
      { upTo: 403_550, rate: 0.24 },
      { upTo: 512_450, rate: 0.32 },
      { upTo: 768_700, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
    hoh: [
      { upTo: 17_700, rate: 0.10 },
      { upTo: 67_450, rate: 0.12 },
      { upTo: 105_700, rate: 0.22 },
      { upTo: 201_750, rate: 0.24 },
      { upTo: 256_200, rate: 0.32 },
      { upTo: 640_600, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
  } as Record<FilingStatus, Array<{ upTo: number; rate: number }>>,
};

function computeProgressiveTax(
  taxableIncome: number,
  status: FilingStatus
): { total: number; rows: TaxBracketRow[] } {
  const safeTaxable = Math.max(0, taxableIncome);
  const brackets = IRS_2026.brackets[status];
  let prevCap = 0;
  let total = 0;
  const rows: TaxBracketRow[] = [];

  for (const b of brackets) {
    if (safeTaxable <= prevCap) break;
    const slice = Math.min(safeTaxable, b.upTo) - prevCap;
    const taxAmount = slice * b.rate;
    total += taxAmount;
    rows.push({
      rate: b.rate,
      taxableAmount: slice,
      taxAmount,
    });
    prevCap = b.upTo;
  }

  return { total, rows };
}

export function calculateSelfEmploymentTax(input: TaxInput): TaxResult {
  const gross1099Income = Math.max(0, input.gross1099Income);
  const businessExpenses = Math.max(0, input.businessExpenses);
  const w2Income = Math.max(0, input.w2Income);
  const stateRate = Math.max(0, Math.min(15, input.stateTaxRatePct)) / 100;

  const mileageDeduction =
    Math.max(0, input.mileageMiles ?? 0) * IRS_2026.mileageRatePerMile;
  const homeOfficeSqFt = Math.min(
    IRS_2026.homeOfficeMaxSqFt,
    Math.max(0, input.homeOfficeSqFt ?? 0)
  );
  const homeOfficeDeduction = homeOfficeSqFt * IRS_2026.homeOfficeRatePerSqFt;

  const totalDeductions =
    businessExpenses + mileageDeduction + homeOfficeDeduction;
  const netScheduleCProfit = Math.max(0, gross1099Income - totalDeductions);

  // IRS Schedule SE rules: SE tax applies when net earnings >= $400
  const taxableSeBase =
    netScheduleCProfit >= 400 ? netScheduleCProfit * IRS_2026.seNetFactor : 0;

  const remainingSsRoom = Math.max(0, IRS_2026.ssWageBase - w2Income);
  const ssTaxable = Math.min(taxableSeBase, remainingSsRoom);
  const socialSecurityTax = ssTaxable * IRS_2026.ssRate;
  const medicareTax = taxableSeBase * IRS_2026.medicareRate;

  const addMedThreshold = IRS_2026.additionalMedicareThreshold[input.filingStatus];
  const combinedMedEarnings = w2Income + taxableSeBase;
  const addMedBaseOnCombined = Math.max(0, combinedMedEarnings - addMedThreshold);
  const addMedBaseOnW2 = Math.max(0, w2Income - addMedThreshold);
  const additionalMedicareTax =
    Math.max(0, addMedBaseOnCombined - addMedBaseOnW2) * 0.009;

  const totalSelfEmploymentTax =
    socialSecurityTax + medicareTax + additionalMedicareTax;
  const halfSeDeduction = (socialSecurityTax + medicareTax) * 0.5;

  const standardDeduction = IRS_2026.standardDeduction[input.filingStatus];

  const agiCombined = w2Income + netScheduleCProfit - halfSeDeduction;
  const preQbiTaxable = Math.max(0, agiCombined - standardDeduction);

  // QBI deduction = 20% of qualified business income (net profit minus half SE tax), capped at 20% of taxable income
  const qbiBase = Math.max(0, netScheduleCProfit - halfSeDeduction);
  const qbiDeduction = input.applyQbiDeduction
    ? Math.min(qbiBase * 0.2, preQbiTaxable * 0.2)
    : 0;

  const federalTaxableIncome = Math.max(0, preQbiTaxable - qbiDeduction);
  const combinedFederal = computeProgressiveTax(
    federalTaxableIncome,
    input.filingStatus
  );

  // Compute W-2-only federal income tax to isolate incremental tax caused by 1099 income
  const w2OnlyTaxable = Math.max(0, w2Income - standardDeduction);
  const w2OnlyFederal = computeProgressiveTax(
    w2OnlyTaxable,
    input.filingStatus
  );

  const incrementalFederalTaxOn1099 = Math.max(
    0,
    combinedFederal.total - w2OnlyFederal.total
  );
  const stateIncomeTax = netScheduleCProfit * stateRate;
  const totalTaxOn1099 =
    totalSelfEmploymentTax + incrementalFederalTaxOn1099 + stateIncomeTax;

  const quarterlyEstimatedPayment = totalTaxOn1099 / 4;
  const effectiveRateOn1099Pct =
    netScheduleCProfit > 0 ? (totalTaxOn1099 / netScheduleCProfit) * 100 : 0;
  const netTakeHome1099 = Math.max(0, netScheduleCProfit - totalTaxOn1099);

  // Approximate W-2 salary needed to match the 1099 take-home + employer FICA/benefits buffer (~7.65% FICA + ~6% benefits)
  const w2EquivalentSalary = netScheduleCProfit * 0.87;

  return {
    gross1099Income,
    totalDeductions,
    mileageDeduction,
    homeOfficeDeduction,
    netScheduleCProfit,
    taxableSeBase,
    socialSecurityTax,
    medicareTax,
    additionalMedicareTax,
    totalSelfEmploymentTax,
    halfSeDeduction,
    standardDeduction,
    qbiDeduction,
    federalTaxableIncome,
    federalIncomeTax: combinedFederal.total,
    federalTaxOnW2Only: w2OnlyFederal.total,
    incrementalFederalTaxOn1099,
    stateIncomeTax,
    totalTaxOn1099,
    quarterlyEstimatedPayment,
    effectiveRateOn1099Pct,
    netTakeHome1099,
    w2EquivalentSalary,
    bracketsBreakdown: combinedFederal.rows,
  };
}
