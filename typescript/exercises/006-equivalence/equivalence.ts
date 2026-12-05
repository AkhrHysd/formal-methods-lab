import { implies } from '../005-implication/implication.js';

export function equivalent(p: boolean, q: boolean): boolean {
  
  return implies(p,q) && implies(q,p)
}

export function canAccessV1(a: boolean, b: boolean, c: boolean): boolean {
  return a && (b || c);
}

export function canAccessV2(a: boolean, b: boolean, c: boolean): boolean {
  return (a && b) || (a && c)
}
