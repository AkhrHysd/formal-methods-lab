import { test, expect } from 'vitest';
import { implies } from './implication.js';

// TODO: 各行に期待値を追加する。
test.each([
  [false, false],
  [false, true],
  [true, true],
])('implication with antecedent %s and consequent %s', (p: boolean, q: boolean) => {
  expect(implies(p, q)).toBe(true);
});

test('implication with antecedent true and consequent false', () => {
  expect(implies(true, false)).toBe(false);
});
