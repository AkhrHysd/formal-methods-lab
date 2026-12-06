export function isAdult(age: number): boolean {
  return age >= 18
}

export function canAfford(balance: number, price: number): boolean {
  return balance >= price
}
