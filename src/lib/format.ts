export function formatCurrency(value: number, currency = "USD"): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: Math.abs(safe) >= 1000 ? 0 : 2,
  }).format(safe);
}

/**
 * Consistent 2-decimal currency formatter for fee schedules, tables, and side-by-side numeric columns
 * so values like $70.00 and $138.75 align vertically without jagged decimal mixing.
 */
export function formatCurrencyExact(value: number, currency = "USD"): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

/**
 * Whole-dollar formatted currency with proper thousand separators (e.g. $1,250).
 */
export function formatCurrencyWhole(value: number, currency = "USD"): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatSignedCurrency(value: number, currency = "USD"): string {
  const safe = Number.isFinite(value) ? value : 0;
  const formatted = formatCurrency(Math.abs(safe), currency);
  if (safe > 0) return `+${formatted}`;
  if (safe < 0) return `-${formatted}`;
  return formatted;
}

export function formatPercent(value: number, digits = 1): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `${safe.toFixed(digits)}%`;
}

export function formatInteger(value: number): string {
  const safe = Number.isFinite(value) ? Math.round(value) : 0;
  return new Intl.NumberFormat("en-US").format(safe);
}
