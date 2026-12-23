export function union(a: ReadonlySet<number>, b: ReadonlySet<number>): Set<number> {
  const n: Set<number> = new Set()
  for( const i of a) {
      if(!n.has(i)){
        n.add(i)
      }
  }
  
    for (const  k of b) {
      if(!n.has(k)){
        n.add(k)
      }
    }
  const ascSet = new Set([...n].sort((a, b) => a - b));
  return ascSet
}

export function intersection(a: ReadonlySet<number>, b: ReadonlySet<number>): Set<number> {
  const n: Set<number> = new Set()
  for( const i of a) {
    for (const  k of b) {
      if(!n.has(k) && a.has(k)){
        n.add(k)
      }
      if(!n.has(i) && b.has(i)){
        n.add(i)
      }
    }
  }
  const ascSet = new Set([...n].sort((a, b) => a - b));
  return ascSet
}

export function difference(a: ReadonlySet<number>, b: ReadonlySet<number>): Set<number> {
  const n: Set<number> = new Set()
  for( const i of a) {
    if( !b.has(i)) {
      n.add(i)
    }
  }
  const ascSet = new Set([...n].sort((a, b) => a - b));
  return ascSet
}
