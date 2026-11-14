/**
 * Backend origin without trailing slash, e.g. http://localhost:5123
 *
 * Prefer NEXT_PUBLIC_API_URL (available on client + server).
 * Fall back to API_BASE_URL by stripping a trailing /api
 * (e.g. http://localhost:5123/api -> http://localhost:5123).
 */
export function getBackendOrigin(): string {
  const fromPublic = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
  if (fromPublic) {
    return fromPublic;
  }

  const fromServer = process.env.API_BASE_URL?.trim().replace(/\/+$/, "");
  if (fromServer) {
    return fromServer.replace(/\/api$/i, "");
  }

  throw new Error(
    "Backend API URL is not configured. Set NEXT_PUBLIC_API_URL or API_BASE_URL.",
  );
}

/** Builds an absolute backend URL from a path like `/api/Stock/getall`. */
export function backendUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getBackendOrigin()}${normalized}`;
}
