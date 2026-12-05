import { test, expect } from 'vitest';
import { canAccessV1, canAccessV2, equivalent } from './equivalence.js';

test.each([
  [false, false],
  [true, true],
])('equivalent(%s, %s)', (p: boolean, q: boolean) => {
  expect(equivalent(p,q)).toBe(true)
});

test.each([
  [false, true],
  [true, false],
])('not equivalent(%s, %s)', (p: boolean, q: boolean) => {
  expect(equivalent(p,q)).toBe(false)
});

test.each([
  [true, false, true],
  [true, true, false],
  [true, true, true],
])('compare access conditions for (%s, %s, %s)', (a: boolean, b: boolean, c: boolean) => {
  expect(canAccessV1(a,b,c)).toBe(true)
  expect(canAccessV2(a,b,c)).toBe(true)
});

test.each([
  [false, false, false],
  [false, false, true],
  [false, true, false],
  [false, true, true],
  [true, false, false],
])('not compare access conditions for (%s, %s, %s)', (a: boolean, b: boolean, c: boolean) => {
  expect(canAccessV1(a,b,c)).toBe(false)
  expect(canAccessV2(a,b,c)).toBe(false)
});