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
