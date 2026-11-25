import { backendUrl } from "@/Infrastructure/Config/backendUrl";
import type { GetAccessTokenCookieOptionsServiceInputDTO } from "../DTOs/Input/GetAccessTokenCookieOptionsServiceInputDTO";
import type { JwtTokenServiceInputDTO } from "../DTOs/Input/JwtTokenServiceInputDTO";
import type { AccessTokenCookieOptionsServiceOutputDTO } from "../DTOs/Output/AccessTokenCookieOptionsServiceOutputDTO";
import type { RefreshAccessTokenServiceOutputDTO } from "../DTOs/Output/RefreshAccessTokenServiceOutputDTO";
import type { ResolvePostLoginPathServiceOutputDTO } from "../DTOs/Output/ResolvePostLoginPathServiceOutputDTO";
import type { ITokenService } from "../Interfaces/ITokenService";
import { JwtService } from "./JwtService";
import {
  ACCESS_TOKEN_COOKIE_MAX_AGE_SECONDS,
  RoleRoutesService,
} from "./RoleRoutesService";

export class TokenService implements ITokenService {
  GetAccessTokenCookieOptions = (
    input?: GetAccessTokenCookieOptionsServiceInputDTO,
  ): AccessTokenCookieOptionsServiceOutputDTO => {
    const maxAgeSeconds = input?.MaxAgeSeconds;

    return {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge:
        typeof maxAgeSeconds === "number" && maxAgeSeconds > 0
          ? maxAgeSeconds
          : ACCESS_TOKEN_COOKIE_MAX_AGE_SECONDS,
    };
  };

  GetClearAccessTokenCookieOptions =
    (): AccessTokenCookieOptionsServiceOutputDTO => {
      return {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
        maxAge: 0,
      };
    };

  RefreshAccessToken = async (
    input: JwtTokenServiceInputDTO,
  ): Promise<RefreshAccessTokenServiceOutputDTO> => {
    const rawToken = input.Token.trim();
    if (!rawToken) {
      return { AccessToken: null };
    }

    try {
      const response = await fetch(backendUrl("/api/Auth/authrefresh"), {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${rawToken}`,
        },
        cache: "no-store",
      });

      if (!response.ok) {
        return { AccessToken: null };
      }

      const payload: unknown = await response.json();
      return { AccessToken: this.readAccessTokenFromRefreshPayload(payload) };
    } catch {
      return { AccessToken: null };
    }
  };

  SaveAccessTokenSession = async (
    input: JwtTokenServiceInputDTO,
  ): Promise<void> => {
    await fetch("/api/auth/session", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      credentials: "same-origin",
      body: JSON.stringify({
        accessToken: input.Token,
        maxAge: ACCESS_TOKEN_COOKIE_MAX_AGE_SECONDS,
      }),
    });
  };

  ResolvePostLoginPath = (
    input: JwtTokenServiceInputDTO,
  ): ResolvePostLoginPathServiceOutputDTO => {
    const { Roles } = new JwtService().GetRolesFromAccessToken({
      Token: input.Token,
    });
    const { PanelPath } = new RoleRoutesService().GetPanelPathForRoles({
      Roles,
    });

    return { PanelPath };
  };

  private readAccessTokenFromRefreshPayload = (
    payload: unknown,
  ): string | null => {
    if (!payload || typeof payload !== "object") {
      return null;
    }

    const root = payload as Record<string, unknown>;
    const nested =
      root.data && typeof root.data === "object"
        ? (root.data as Record<string, unknown>)
        : null;

    if (typeof nested?.accessToken === "string" && nested.accessToken.trim()) {
      return nested.accessToken.trim();
    }

    if (typeof root.accessToken === "string" && root.accessToken.trim()) {
      return root.accessToken.trim();
    }

    return null;
  };
}
