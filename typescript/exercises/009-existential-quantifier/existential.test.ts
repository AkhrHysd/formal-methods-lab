import { test } from 'vitest';
import { anySatisfy, findWitness } from './existential.js';

const isEven = (n: number): boolean => n % 2 === 0;

const cases = [
  { values: [1, 2, 4] },
  { values: [1, 3, 5] },
  { values: [] },
  { values: [0, 1, 2] },
  { values: [8, 6, 4] },
];

test.each(cases)('anySatisfy($values)', ({ values }) => {
  const actual = anySatisfy(values, isEven);
  // TODO: Add the expected values and assert the result for each case.
});

test.each(cases)('findWitness($values)', ({ values }) => {
  const actual = findWitness(values, isEven);
  // TODO: Add the expected values and assert the result for each case.
});
