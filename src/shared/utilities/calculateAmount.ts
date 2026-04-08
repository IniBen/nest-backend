/**
 *
 * @param percentage The percentage the user wants to buy
 * @param availableShares The available shares at the moment
 * @param pricePerShare The price of one share
 * @returns the equivalent amount and the new amount of shares
 */
export function CalculateAmountWhenGivenPercentage(
  percentage: number,
  availableShares: number,
  pricePerShare: number,
  raisedAmount: number,
) {
  const numberOfShares = (percentage / 100) * availableShares;

  const amount = pricePerShare * numberOfShares;

  const newAvailableShares = availableShares - numberOfShares;

  const newRaisedAmount = raisedAmount + amount;

  return {
    newAvailableShares,
    newRaisedAmount,
    amount,
  };
}
