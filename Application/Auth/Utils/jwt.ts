const ROLE_CLAIM =
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";

export type JwtPayload = {
  exp?: number;
  [key: string]: unknown;
};

export function decodeJwtPayload(token: string): JwtPayload | null {
  const parts = token.split(".");
  if (parts.length < 2) {
    return null;
  }

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "=",
    );
    const json =
      typeof atob === "function"
        ? atob(padded)
        : Buffer.from(padded, "base64").toString("utf8");
    return JSON.parse(json) as JwtPayload;
  } catch {
    return null;
  }
}

export function getRolesFromAccessToken(token: string): string[] {
  const payload = decodeJwtPayload(token);
  if (!payload) {
    return [];
  }

  const roleClaim = payload[ROLE_CLAIM] ?? payload.role;
  if (typeof roleClaim === "string") {
    return [roleClaim];
  }

  if (Array.isArray(roleClaim)) {
    return roleClaim.filter((role): role is string => typeof role === "string");
  }

  return [];
}

export function getTokenMaxAgeSeconds(token: string): number | undefined {
  const payload = decodeJwtPayload(token);
  if (!payload?.exp) {
    return undefined;
  }

  const seconds = payload.exp - Math.floor(Date.now() / 1000);
  return seconds > 0 ? seconds : undefined;
}

export function getValidAccessToken(
  token: string | undefined,
): string | null {
  if (!token) {
    return null;
  }

  const payload = decodeJwtPayload(token);
  if (!payload) {
    return null;
  }

  if (typeof payload.exp === "number" && payload.exp * 1000 <= Date.now()) {
    return null;
  }

  return token;
}
