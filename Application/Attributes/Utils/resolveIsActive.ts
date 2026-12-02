export function resolveIsActive(item: {
  isActive?: boolean;
  IsActive?: boolean;
}): boolean {
  return Boolean(item.isActive ?? item.IsActive);
}
