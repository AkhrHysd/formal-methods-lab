import { test, expect } from 'vitest';
import { allSatisfy } from './universal.js';

const isEven = (n: number): boolean => n % 2 === 0;
const isBelowTen = (n: number): boolean => n < 10;

test.each([
  { values: [2, 4, 6], predicate: isEven },
  { values: [], predicate: isEven },
  { values: [0], predicate: isEven },
])('allSatisfy($values)', ({ values, predicate }) => {
  const actual = allSatisfy(values, predicate);
  expect(actual).toBe(true)
});

test.each([
  { values: [2, 3, 4], predicate: isEven },
  { values: [3, 2], predicate: isEven },
  { values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], predicate: isBelowTen },
])('allSatisfy($values)', ({ values, predicate }) => {
  const actual = allSatisfy(values, predicate);
  expect(actual).toBe(false)
});