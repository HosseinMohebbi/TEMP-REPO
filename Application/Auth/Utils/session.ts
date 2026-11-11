import { ACCESS_TOKEN_COOKIE } from "./roleRoutes";
import { getRolesFromAccessToken, getTokenMaxAgeSeconds } from "./jwt";
import { getPanelPathForRoles } from "./roleRoutes";

export async function saveAccessTokenSession(
  accessToken: string,
): Promise<void> {
  const maxAge = getTokenMaxAgeSeconds(accessToken);

  await fetch("/api/auth/session", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    credentials: "same-origin",
    body: JSON.stringify({
      accessToken,
      maxAge,
    }),
  });
}

export function resolvePostLoginPath(accessToken: string): string | null {
  const roles = getRolesFromAccessToken(accessToken);
  return getPanelPathForRoles(roles);
}

export { ACCESS_TOKEN_COOKIE };
