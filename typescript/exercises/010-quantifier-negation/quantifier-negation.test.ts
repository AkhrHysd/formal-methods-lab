import { test } from 'vitest';
import { noSatisfy, notAllSatisfy } from './quantifier-negation.js';

const isEven = (n: number): boolean => n % 2 === 0;

const cases = [
  { values: [] },
  { values: [2, 4, 6] },
  { values: [1, 3, 5] },
  { values: [1, 2, 3] },
  { values: [0] },
];

test.each(cases)('noSatisfy($values)', ({ values }) => {
  const actual = noSatisfy(values, isEven);
  // TODO: この関数の期待値を各ケースに記入して actual と比較する。
  // TODO: some を使った別表現の結果と actual を比較する。
});

test.each(cases)('notAllSatisfy($values)', ({ values }) => {
  const actual = notAllSatisfy(values, isEven);
  // TODO: この関数の期待値を各ケースに記入して actual と比較する。
  // TODO: every を使った別表現の結果と actual を比較する。
});
