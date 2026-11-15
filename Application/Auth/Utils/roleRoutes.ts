import type { PanelSidebarRole } from "@/Domain/PanelSidebarList";

export const ACCESS_TOKEN_COOKIE = "token";

export const PANEL_BASE_PATH = "/panel" as const;

export type PanelBasePath = typeof PANEL_BASE_PATH;

const ADMIN_ROLES = new Set(["ADMIN", "SUPER_ADMIN"]);
const WAREHOUSE_ROLES = new Set(["STOCK_KEEPER"]);

const ADMIN_ONLY_SEGMENTS = new Set([
  "users",
  "groups",
  "providers",
  "base-information",
]);

export function isAdminRole(role: string): boolean {
  return ADMIN_ROLES.has(role);
}

export function isWarehouseRole(role: string): boolean {
  return WAREHOUSE_ROLES.has(role);
}

export function canAccessAdminPanel(roles: string[]): boolean {
  return roles.some((role) => isAdminRole(role));
}

export function canAccessWarehousePanel(roles: string[]): boolean {
  return roles.some((role) => isWarehouseRole(role));
}

export function hasPanelAccess(roles: string[]): boolean {
  return getSidebarRoleForRoles(roles) !== null;
}

export function getSidebarRoleForRoles(
  roles: string[],
): PanelSidebarRole | null {
  if (canAccessAdminPanel(roles)) {
    return "admin";
  }

  if (canAccessWarehousePanel(roles)) {
    return "warehouse";
  }

  return null;
}

export function getPanelPathForRoles(roles: string[]): PanelBasePath | null {
  return hasPanelAccess(roles) ? PANEL_BASE_PATH : null;
}

function getFirstPanelSegment(pathname: string): string | null {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] !== "panel") {
    return null;
  }

  return parts[1] ?? null;
}

export function isAdminOnlyPanelPath(pathname: string): boolean {
  const segment = getFirstPanelSegment(pathname);
  if (!segment) {
    return false;
  }

  if (ADMIN_ONLY_SEGMENTS.has(segment)) {
    return true;
  }

  // جزئیات انبار ادمین مثل managers / storage-positions
  if (segment === "inventory" && pathname !== "/panel/inventory") {
    return true;
  }

  return false;
}

export function canAccessPanelPath(
  roles: string[],
  pathname: string,
): boolean {
  if (!(pathname === "/panel" || pathname.startsWith("/panel/"))) {
    return false;
  }

  if (!hasPanelAccess(roles)) {
    return false;
  }

  if (isAdminOnlyPanelPath(pathname) && !canAccessAdminPanel(roles)) {
    return false;
  }

  return true;
}
