export interface DailySaleRateSource {
  rate_per_kg?: number | string | null;
  custom_rate?: number | string | null;
  total_amount: number | string;
  qty_kg: number | string;
}

export function getDailySaleRate(
  sale: DailySaleRateSource,
  fallbackRate: number
): number {
  const savedRate = Number(sale.rate_per_kg);
  if (sale.rate_per_kg !== null && sale.rate_per_kg !== undefined && Number.isFinite(savedRate)) {
    return savedRate;
  }

  const customRate = Number(sale.custom_rate);
  if (sale.custom_rate !== null && sale.custom_rate !== undefined && Number.isFinite(customRate)) {
    return customRate;
  }

  const quantity = Number(sale.qty_kg);
  const total = Number(sale.total_amount);
  if (quantity > 0 && Number.isFinite(total)) return total / quantity;

  return fallbackRate;
}
