import { JwtService } from "../Services/JwtService";
import {
  ACCESS_TOKEN_COOKIE,
  RoleRoutesService,
} from "../Services/RoleRoutesService";

export async function saveAccessTokenSession(
  accessToken: string,
): Promise<void> {
  const { MaxAgeSeconds } = new JwtService().GetTokenMaxAgeSeconds({
    Token: accessToken,
    NowMs: Date.now(),
  });

  await fetch("/api/auth/session", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    credentials: "same-origin",
    body: JSON.stringify({
      accessToken,
      maxAge: MaxAgeSeconds ?? undefined,
    }),
  });
}

export function resolvePostLoginPath(accessToken: string): string | null {
  const { Roles } = new JwtService().GetRolesFromAccessToken({
    Token: accessToken,
  });
  const { PanelPath } = new RoleRoutesService().GetPanelPathForRoles({
    Roles,
  });
  return PanelPath;
}

export { ACCESS_TOKEN_COOKIE };
