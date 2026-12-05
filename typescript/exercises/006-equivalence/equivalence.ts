export function equivalent(p: boolean, q: boolean): boolean {
  return (p && q) || (!p && !q)
}

export function canAccessV1(a: boolean, b: boolean, c: boolean): boolean {
  return a && (b || c);
}

export function canAccessV2(a: boolean, b: boolean, c: boolean): boolean {
  return (a && b) || (a && c)
}
