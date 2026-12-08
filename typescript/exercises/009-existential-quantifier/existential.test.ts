import { test, expect } from 'vitest';
import { anySatisfy, findWitness } from './existential.js';

const isEven = (n: number): boolean => n % 2 === 0;

const cases = [
  { values: [1, 2, 4], expected: true, expectedWitness: 2},
  { values: [1, 3, 5], expected: false, expectedWitness: undefined },
  { values: [], expected: false, expectedWitness: undefined },
  { values: [0, 1, 2], expected: true, expectedWitness: 0 },
  { values: [8, 6, 4], expected: true, expectedWitness: 8 },
];

test.each(cases)('anySatisfy($values)', ({ values,expected }) => {
  const actual = anySatisfy(values, isEven);
  expect(actual).toBe(expected)
});

test.each(cases)('findWitness($values)', ({ values,expectedWitness }) => {
  const actual = findWitness(values, isEven);
  expect(actual).toBe(expectedWitness)
});
