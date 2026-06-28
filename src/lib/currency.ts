import { DEFAULT_CURRENCY } from "@/shared/constants";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(DEFAULT_CURRENCY.locale, {
    style: "currency",
    currency: DEFAULT_CURRENCY.code,
    maximumFractionDigits: 0,
  }).format(amount);
}