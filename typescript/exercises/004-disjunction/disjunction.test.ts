import { test, expect } from 'vitest';
import { canViewDocument } from './disjunction.js';

test.each([
  [false, true],
  [true, false],
  [true, true],
])('document access with ownership %s and view permission %s', (isOwner: boolean, hasViewPermission: boolean) => {
  expect(canViewDocument(isOwner, hasViewPermission)).toBe(true)
});

test('document access with ownership false and view permission false', () => {
  expect(canViewDocument(false, false)).toBe(false)
});
