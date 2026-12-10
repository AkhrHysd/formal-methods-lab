export function noSatisfy(
  values: readonly number[],
  predicate: (n: number) => boolean,
): boolean {
  for ( const c of values) {
    if(!predicate(c)) {
      return true
    }
  }
  return false
}

export function notAllSatisfy(
  values: readonly number[],
  predicate: (n: number) => boolean,
): boolean {
  for ( const c of values) {
    if(predicate(c)) {
      return false
    }
  }
  return true
}
