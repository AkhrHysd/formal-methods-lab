import { test, expect } from 'vitest';
import { canAccessAdmin } from './conjunction.js';

test.each([
  [false, false],
  [false, true],
  [true, false],
])('admin access with authentication %s and permission %s', (isAuthenticated, hasAdminPermission) => {
  expect(canAccessAdmin(isAuthenticated, hasAdminPermission)).toBe(false);
});

test('admin access with authentication true and permission true'), () => {
  expect(canAccessAdmin(true, true)).toBe(true);
};
