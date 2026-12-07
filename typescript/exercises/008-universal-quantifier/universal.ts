export function allSatisfy(
  values: readonly number[],
  predicate: (n: number) => boolean
): boolean {
  for( const i of values ) {
    if( !predicate(i)) {
      return false
    }
  }
  return true
}
