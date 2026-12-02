export function implies(p: boolean, q: boolean): boolean {
  if (p && !q) {
    return false;
  }
  return true;
}
