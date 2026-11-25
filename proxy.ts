import { NextResponse, type NextRequest } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import {
  ACCESS_TOKEN_COOKIE,
  RoleRoutesService,
} from "@/Application/Auth/Services/RoleRoutesService";
import { TokenService } from "@/Application/Auth/Services/TokenService";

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
  const tokenService = new TokenService();

  const rawToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  let { AccessToken } = jwtService.GetValidAccessToken({
    Token: rawToken,
    NowMs: Date.now(),
  });
  let didRefresh = false;
  let requestHeaders = new Headers(request.headers);

  if (!AccessToken && rawToken) {
    const { AccessToken: refreshedToken } =
      await tokenService.RefreshAccessToken({ Token: rawToken });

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
    response.cookies.set(
      ACCESS_TOKEN_COOKIE,
      "",
      tokenService.GetClearAccessTokenCookieOptions(),
    );
    return response;
  }

  const { Roles } = jwtService.GetRolesFromAccessToken({ Token: AccessToken });
  const pathname = request.nextUrl.pathname;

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
        tokenService.GetAccessTokenCookieOptions(),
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
      tokenService.GetAccessTokenCookieOptions(),
    );
  }

  return response;
}

export const config = {
  matcher: ["/panel", "/panel/:path*"],
};
