import { test } from 'vitest';
import { canAfford, isAdult } from './predicate.js';

test.each([
  [0], // TODO: 期待値を追加する。
  [17],
  [18],
  [19],
])('isAdult(%s)', (age) => {
  const actual = isAdult(age);
  // TODO: actual を期待値と比較するアサーションを書く。
  throw new Error('isAdult assertion is not implemented');
});

test.each([
  [100, 50], // TODO: 期待値を追加する。
  [100, 100],
  [100, 101],
  [0, 0],
  [0, 1],
])('canAfford(%s, %s)', (balance, price) => {
  const actual = canAfford(balance, price);
  // TODO: actual を期待値と比較するアサーションを書く。
  throw new Error('canAfford assertion is not implemented');
});
