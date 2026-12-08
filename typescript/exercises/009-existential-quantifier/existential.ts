export function anySatisfy(
  values: readonly number[],
  predicate: (n: number) => boolean,
): boolean {
  for( const n of values ) {
    if(predicate(n)) {
      return true
    }
  }
  return false
}

export function findWitness(
  values: readonly number[],
  predicate: (n: number) => boolean,
): number | undefined {
  for( const n of values ) {
    if(predicate(n)) {
      return n
    }
  }
  return undefined
}
