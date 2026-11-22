/** Mirrors Beresan.Domain.Enums.UserRole */
export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
  STOCKMANAGER = "STOCKMANAGER",
  STOCK_KEEPER = "STOCK_KEEPER",
  SUPPLIER = "SUPPLIER",
  FUNDER = "FUNDER",
  SUPER_ADMIN = "SUPER_ADMIN",
  GroupPeople = "GroupPeople",
}

export const ADMIN_USER_ROLES: readonly UserRole[] = [
  UserRole.ADMIN,
  UserRole.SUPER_ADMIN,
] as const;

export const WAREHOUSE_USER_ROLES: readonly UserRole[] = [
  UserRole.STOCK_KEEPER,
] as const;

const USER_ROLE_BY_NAME = new Map<string, UserRole>(
  Object.values(UserRole).map((role) => [role.toUpperCase(), role]),
);

/** Normalize JWT / claim role strings to backend enum names. */
export function normalizeUserRole(role: string): string {
  const trimmed = role.trim();
  if (!trimmed) {
    return trimmed;
  }

  // Backend sometimes emits roles claim as a JSON array string.
  if (trimmed.startsWith("[")) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (Array.isArray(parsed) && parsed.length === 1) {
        return normalizeUserRole(String(parsed[0]));
      }
    } catch {
      // keep trimmed
    }
  }

  const compact = trimmed.replace(/[\s-]/g, "_").toUpperCase();
  // Accept STOCKKEEPER / StockKeeper → STOCK_KEEPER
  if (compact === "STOCKKEEPER" || compact === "STOCK_KEEPER") {
    return UserRole.STOCK_KEEPER;
  }

  return USER_ROLE_BY_NAME.get(compact) ?? trimmed;
}

export function expandUserRoles(roles: readonly string[]): string[] {
  const expanded = new Set<string>();

  for (const role of roles) {
    const trimmed = role.trim();
    if (!trimmed) {
      continue;
    }

    if (trimmed.startsWith("[")) {
      try {
        const parsed: unknown = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            const normalized = normalizeUserRole(String(item));
            if (normalized) {
              expanded.add(normalized);
            }
          }
          continue;
        }
      } catch {
        // fall through
      }
    }

    const normalized = normalizeUserRole(trimmed);
    if (normalized) {
      expanded.add(normalized);
    }
  }

  return Array.from(expanded);
}

export function isAdminUserRole(role: string): boolean {
  const normalized = normalizeUserRole(role);
  return (
    normalized === UserRole.ADMIN || normalized === UserRole.SUPER_ADMIN
  );
}

export function isWarehouseUserRole(role: string): boolean {
  return normalizeUserRole(role) === UserRole.STOCK_KEEPER;
}

export function hasAdminUserRole(roles: readonly string[]): boolean {
  return expandUserRoles(roles).some((role) => isAdminUserRole(role));
}

export function hasWarehouseUserRole(roles: readonly string[]): boolean {
  return expandUserRoles(roles).some((role) => isWarehouseUserRole(role));
}
