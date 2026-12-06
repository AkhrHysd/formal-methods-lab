import { test, expect } from 'vitest';
import { canAfford, isAdult } from './predicate.js';

test.each([
  [0], // TODO: 期待値を追加する。
  [17],
])('not isAdult(%s)', (age) => {
  const actual = isAdult(age);
  expect(actual).toBe(false)
});

test.each([
  [18],
  [19],
])('isAdult(%s)', (age) => {
  const actual = isAdult(age);
  expect(actual).toBe(true)
});

test.each([
  [100, 50], // TODO: 期待値を追加する。
  [100, 100],
  [0, 0],
])('canAfford(%s, %s)', (balance, price) => {
  const actual = canAfford(balance, price);
  expect(actual).toBe(true)
});

test.each([
  [100, 101],
  [0, 1],
])('not canAfford(%s, %s)', (balance, price) => {
  const actual = canAfford(balance, price);
  expect(actual).toBe(false)
});