export function getBillingMonthDateRange(monthStr: string) {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(monthStr);
  if (!match) {
    throw new Error("Billing month must use the YYYY-MM format.");
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const lastDay = new Date(0);
  lastDay.setUTCFullYear(year, month, 0);
  lastDay.setUTCHours(0, 0, 0, 0);

  return {
    startDate: `${monthStr}-01`,
    endDate: `${monthStr}-${String(lastDay.getUTCDate()).padStart(2, "0")}`,
  };
}

export function calculateMonthlyBillBalances(
  totalMilkCost: number,
  totalPayments: number
) {
  const currentMonthBalance = totalMilkCost - totalPayments;
  return {
    currentMonthBalance,
    netPayableAmount: currentMonthBalance,
    outstandingBalance: Math.max(0, currentMonthBalance),
  };
}
