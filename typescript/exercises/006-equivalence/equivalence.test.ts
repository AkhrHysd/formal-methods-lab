import { test } from 'vitest';
import { canAccessV1, canAccessV2, equivalent } from './equivalence.js';

// TODO: 各行に演習Aの期待値を追加する。
test.each([
  [false, false],
  [false, true],
  [true, false],
  [true, true],
])('equivalent(%s, %s)', (p: boolean, q: boolean) => {
  // TODO: equivalent の戻り値を期待値と比較する。
  throw new Error('Add the equivalence assertion');
});

test.each([
  [false, false, false],
  [false, false, true],
  [false, true, false],
  [false, true, true],
  [true, false, false],
  [true, false, true],
  [true, true, false],
  [true, true, true],
])('compare access conditions for (%s, %s, %s)', (a: boolean, b: boolean, c: boolean) => {
  // TODO: canAccessV1 の戻り値を期待値にして canAccessV2 と比較する。
  throw new Error('Add the access comparison assertion');
});
