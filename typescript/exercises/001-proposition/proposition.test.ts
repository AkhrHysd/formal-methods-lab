import { test,expect } from 'vitest';
import { canUsePoints } from './proposition.js'

test.each([
  [10, 5],
  [10, 10],
  [0, 0],
])('canUsePoints(%i, %i)', (balance, usage) => {
  expect(canUsePoints(balance,usage)).toBe(true)
});
test.each([
  [10, 11],
  [0, 1],
])('not canUsePoints(%i, %i)', (balance, usage) => {
  expect(canUsePoints(balance,usage)).toBe(false)
});