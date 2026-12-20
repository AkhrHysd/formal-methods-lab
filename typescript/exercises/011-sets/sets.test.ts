import { test } from 'vitest';
import { isSubset } from './sets.js';

// TODO: 各行に仕様から導いた期待値を追加する。
const cases = [
  { a: [], b: [] },
  { a: [], b: [1, 2] },
  { a: [1, 2], b: [1, 2] },
  { a: [1, 2], b: [1, 2, 3] },
  { a: [1, 4], b: [1, 2, 3] },
];

test.each(cases)('isSubset case %#', ({ a, b }) => {
  const actual = isSubset(new Set(a), new Set(b));
  // TODO: expect を import し、actual と期待値を比較する。
  throw new Error('TODO: assertion');
});
