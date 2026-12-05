export function canUsePoints(balance: number, usage: number): boolean {
  return balance >= usage
}
