export type ProcessorKind = "stripe" | "paypal" | "shopify" | "ach";

export interface MarginInput {
  unitCost: number;
  sellingPrice: number;
  processor: ProcessorKind;
  monthlyFixedCosts: number;
  monthlyUnitsSold: number;
}

export interface MarginResult {
  sellingPrice: number;
  unitCost: number;
  paymentFeePerUnit: number;
  netRevenuePerUnit: number;
  netProfitPerUnit: number;
  grossMarginPct: number;
  netMarginPct: number;
  markupPct: number;
  breakEvenUnits: number | null;
  monthlyNetProfit: number;
}

export const PROCESSOR_FEES: Record<
  ProcessorKind,
  { label: string; pct: number; fixed: number }
> = {
  stripe: { label: "Stripe / Card (2.9% + $0.30)", pct: 0.029, fixed: 0.3 },
  paypal: { label: "PayPal Standard (3.49% + $0.49)", pct: 0.0349, fixed: 0.49 },
  shopify: { label: "Shopify Payments (2.9% + $0.30)", pct: 0.029, fixed: 0.3 },
  ach: { label: "ACH / Wire / Cash (0%)", pct: 0, fixed: 0 },
};

export function calculateProfitMargin(input: MarginInput): MarginResult {
  const unitCost = Math.max(0, input.unitCost);
  const sellingPrice = Math.max(0, input.sellingPrice);
  const feeCfg = PROCESSOR_FEES[input.processor];
  const paymentFeePerUnit =
    sellingPrice > 0 ? sellingPrice * feeCfg.pct + feeCfg.fixed : 0;

  const netRevenuePerUnit = Math.max(0, sellingPrice - paymentFeePerUnit);
  const netProfitPerUnit = netRevenuePerUnit - unitCost;

  const grossMarginPct =
    sellingPrice > 0 ? ((sellingPrice - unitCost) / sellingPrice) * 100 : 0;
  const netMarginPct =
    sellingPrice > 0 ? (netProfitPerUnit / sellingPrice) * 100 : 0;
  const markupPct =
    unitCost > 0 ? ((sellingPrice - unitCost) / unitCost) * 100 : 0;

  const monthlyFixedCosts = Math.max(0, input.monthlyFixedCosts);
  const monthlyUnitsSold = Math.max(0, input.monthlyUnitsSold);

  const breakEvenUnits =
    netProfitPerUnit > 0
      ? Math.ceil(monthlyFixedCosts / netProfitPerUnit)
      : null;

  const monthlyNetProfit =
    netProfitPerUnit * monthlyUnitsSold - monthlyFixedCosts;

  return {
    sellingPrice,
    unitCost,
    paymentFeePerUnit,
    netRevenuePerUnit,
    netProfitPerUnit,
    grossMarginPct,
    netMarginPct,
    markupPct,
    breakEvenUnits,
    monthlyNetProfit,
  };
}
