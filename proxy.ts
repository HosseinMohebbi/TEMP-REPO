import { NextResponse, type NextRequest } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import {
  ACCESS_TOKEN_COOKIE,
  RoleRoutesService,
} from "@/Application/Auth/Services/RoleRoutesService";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

const DEFAULT_TOKEN_MAX_AGE_SECONDS = 60 * 60 * 24;

function tokenCookieOptions(maxAgeSeconds: number | null) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge:
      maxAgeSeconds && maxAgeSeconds > 0
        ? maxAgeSeconds
        : DEFAULT_TOKEN_MAX_AGE_SECONDS,
  };
}

function clearAccessTokenCookie(response: NextResponse) {
  response.cookies.set(ACCESS_TOKEN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
  });
}

function readAccessTokenFromRefreshPayload(payload: unknown): string | null {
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
}

async function refreshAccessToken(rawToken: string): Promise<string | null> {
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
      return null;
    }

    const payload: unknown = await response.json();
    return readAccessTokenFromRefreshPayload(payload);
  } catch {
    return null;
  }
}

function buildRequestHeadersWithAccessToken(
  request: NextRequest,
  accessToken: string,
): Headers {
  request.cookies.set(ACCESS_TOKEN_COOKIE, accessToken);

  const cookieHeader = request.cookies
    .getAll()
    .map((cookie) => `${cookie.name}=${cookie.value}`)
    .join("; ");

  const headers = new Headers(request.headers);
  if (cookieHeader) {
    headers.set("cookie", cookieHeader);
  } else {
    headers.delete("cookie");
  }

  return headers;
}

export async function proxy(request: NextRequest) {
  const jwtService = new JwtService();
  const roleRoutesService = new RoleRoutesService();

  const rawToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  let { AccessToken } = jwtService.GetValidAccessToken({
    Token: rawToken,
    NowMs: Date.now(),
  });
  let didRefresh = false;
  let requestHeaders = new Headers(request.headers);

  if (!AccessToken && rawToken) {
    const refreshedToken = await refreshAccessToken(rawToken);

    if (refreshedToken) {
      AccessToken = refreshedToken;
      didRefresh = true;
      requestHeaders = buildRequestHeadersWithAccessToken(
        request,
        refreshedToken,
      );
    }
  }

  if (!AccessToken) {
    const loginUrl = new URL("/", request.url);
    loginUrl.searchParams.set(
      "returnTo",
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
    );

    const response = NextResponse.redirect(loginUrl);
    clearAccessTokenCookie(response);
    return response;
  }

  const { Roles } = jwtService.GetRolesFromAccessToken({ Token: AccessToken });
  const pathname = request.nextUrl.pathname;
  const { MaxAgeSeconds } = jwtService.GetTokenMaxAgeSeconds({
    Token: AccessToken,
    NowMs: Date.now(),
  });

  if (
    !roleRoutesService.CanAccessPanelPath({ Roles, Pathname: pathname })
      .CanAccess
  ) {
    const { PanelPath } = roleRoutesService.GetPanelPathForRoles({ Roles });
    const response = NextResponse.redirect(
      new URL(PanelPath ?? "/", request.url),
    );

    if (didRefresh) {
      response.cookies.set(
        ACCESS_TOKEN_COOKIE,
        AccessToken,
        tokenCookieOptions(MaxAgeSeconds),
      );
    }

    return response;
  }

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  if (didRefresh) {
    response.cookies.set(
      ACCESS_TOKEN_COOKIE,
      AccessToken,
      tokenCookieOptions(MaxAgeSeconds),
    );
  }

  return response;
}

export const config = {
  matcher: ["/panel", "/panel/:path*"],
};
