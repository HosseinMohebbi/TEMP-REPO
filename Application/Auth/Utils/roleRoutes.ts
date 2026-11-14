export const ACCESS_TOKEN_COOKIE = "token";

const ADMIN_ROLES = new Set(["ADMIN", "SUPER_ADMIN"]);

export function getPanelPathForRoles(roles: string[]): string | null {
  if (roles.some((role) => ADMIN_ROLES.has(role))) {
    return "/panel";
  }

  return "/panel";
}

export function canAccessAdminPanel(roles: string[]): boolean {
  return roles.some((role) => ADMIN_ROLES.has(role));
}
