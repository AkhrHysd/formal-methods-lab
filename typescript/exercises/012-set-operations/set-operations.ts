export function union(a: ReadonlySet<number>, b: ReadonlySet<number>): Set<number> {
  const n: Set<number> = new Set()
  for( const i of a) {
        n.add(i)
  }
    for (const  k of b) {
        n.add(k)
    }
  return n
}

export function intersection(a: ReadonlySet<number>, b: ReadonlySet<number>): Set<number> {
  const n: Set<number> = new Set()
  for( const i of a) {
    if(b.has(i)) {
      n.add(i)
    }
  }
  return n
}

export function difference(a: ReadonlySet<number>, b: ReadonlySet<number>): Set<number> {
  const n: Set<number> = new Set()
  for( const i of a) {
    if( !b.has(i)) {
      n.add(i)
    }
  }
  return n
}
