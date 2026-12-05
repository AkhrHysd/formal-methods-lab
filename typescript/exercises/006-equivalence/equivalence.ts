export function equivalent(p: boolean, q: boolean): boolean {
  const imp = (x:boolean, y:boolean) => {
    return y
  }
  return imp(p,q) === imp(q,p)
}

export function canAccessV1(a: boolean, b: boolean, c: boolean): boolean {
  return a && (b || c);
}

export function canAccessV2(a: boolean, b: boolean, c: boolean): boolean {
  return (a && b) || (a && c)
}
