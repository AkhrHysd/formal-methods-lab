import { test } from 'vitest';
import { implies } from './implication.js';

// TODO: 各行に期待値を追加する。
test.each([
  [false, false],
  [false, true],
  [true, false],
  [true, true],
])('implication with antecedent %s and consequent %s', (p: boolean, q: boolean) => {
  // TODO: expect を import し、戻り値を期待値と比較する。
  implies(p, q);
  throw new Error('implication assertion is not implemented');
});
