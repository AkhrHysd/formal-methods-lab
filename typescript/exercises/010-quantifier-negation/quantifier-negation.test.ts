import { test, expect } from 'vitest';
import { noSatisfy, notAllSatisfy } from './quantifier-negation.js';

const isEven = (n: number): boolean => n % 2 === 0;

const cases = [
  { values: [], isNoSatisfy: true, isNotAllSatisfy: false },
  { values: [2, 4, 6], isNoSatisfy: false, isNotAllSatisfy: false },
  { values: [1, 3, 5], isNoSatisfy: true, isNotAllSatisfy: true },
  { values: [1, 2, 3], isNoSatisfy: false, isNotAllSatisfy: true },
  { values: [0], isNoSatisfy: false, isNotAllSatisfy: false },
];

test.each(cases)('noSatisfy($values)', ({ values, isNoSatisfy }) => {
  const actual = noSatisfy(values, isEven);
  expect(actual).toBe(isNoSatisfy)
  expect(actual).toBe(!values.some(isEven))
});

test.each(cases)('notAllSatisfy($values)', ({ values,isNotAllSatisfy }) => {
  const actual = notAllSatisfy(values, isEven);
  expect(actual).toBe(isNotAllSatisfy)
  expect(actual).toBe(!values.every(isEven))
});
