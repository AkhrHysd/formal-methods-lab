import { test, expect } from 'vitest';
import { noSatisfy, notAllSatisfy } from './quantifier-negation.js';

const isEven = (n: number): boolean => n % 2 === 0;

const cases = [
  { values: [], isNoSatisfy: false, isNotAllSatisfy: true },
  { values: [2, 4, 6], isNoSatisfy: false, isNotAllSatisfy: false },
  { values: [1, 3, 5], isNoSatisfy: true, isNotAllSatisfy: true },
  { values: [1, 2, 3], isNoSatisfy: true, isNotAllSatisfy: false },
  { values: [0], isNoSatisfy: false, isNotAllSatisfy: false },
];

test.each(cases)('noSatisfy($values)', ({ values, isNoSatisfy }) => {
  const actual = noSatisfy(values, isEven);
  expect(actual).toBe(isNoSatisfy)
});

test.each(cases)('notAllSatisfy($values)', ({ values,isNotAllSatisfy }) => {
  const actual = notAllSatisfy(values, isEven);
  expect(actual).toBe(isNotAllSatisfy)
});
