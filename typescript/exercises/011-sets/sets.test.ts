import { test,expect } from 'vitest';
import { isSubset } from './sets.js';

// TODO: 各行に仕様から導いた期待値を追加する。
const cases = [
  { a: [], b: [], has: true },
  { a: [], b: [1, 2], has: true },
  { a: [1], b: [], has: false },
  { a: [1, 2], b: [1, 2], has: true },
  { a: [1, 2], b: [1, 2, 3], has: true },
  { a: [1, 4], b: [1, 2, 3], has: false },
];

test.each(cases)('isSubset case %#', ({ a, b, has }) => {
  const actual = isSubset(new Set(a), new Set(b));
  expect(actual).toBe(has)
});
