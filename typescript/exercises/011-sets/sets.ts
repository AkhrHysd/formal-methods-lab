export function isSubset(a: ReadonlySet<number>, b: ReadonlySet<number>): boolean {
  for( const i of a) {
    if(b.size === 0) {
      return true
    }
    if(!b.has(i)){
      return false
    }
  }
  return true
}
