export function canViewDocument(isOwner: boolean, hasViewPermission: boolean): boolean {
  return isOwner || hasViewPermission;
}
