export function canAccessAdmin(isAuthenticated: boolean, hasAdminPermission: boolean): boolean {
  return isAuthenticated && hasAdminPermission;
}
