import { NextResponse, type NextRequest } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import {
  ACCESS_TOKEN_COOKIE,
  RoleRoutesService,
} from "@/Application/Auth/Services/RoleRoutesService";
import { buildRequestUrl } from "@/Infrastructure/Http/buildRequestUrl";
import { executeHttpRequest } from "@/Infrastructure/Http/executeHttpRequest";

const AUTH_REFRESH_PATH = "/Auth/authrefresh";

export async function proxy(request: NextRequest) {
  const jwtService = new JwtService();
  const roleRoutesService = new RoleRoutesService();

  const rawToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  let { AccessToken } = jwtService.GetValidAccessToken({ Token: rawToken });
  let didRefresh = false;

  if (!AccessToken && rawToken) {
    const apiBaseUrl = process.env.API_BASE_URL?.trim();
    if (apiBaseUrl) {
      const refreshResult = await executeHttpRequest<unknown>({
        targetUrl: buildRequestUrl(apiBaseUrl, { url: AUTH_REFRESH_PATH }),
        input: {
          url: AUTH_REFRESH_PATH,
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${rawToken}`,
          },
        },
      });

      if (refreshResult.ok && refreshResult.data && typeof refreshResult.data === "object") {
        const root = refreshResult.data as Record<string, unknown>;
        const nested =
          root.data && typeof root.data === "object"
            ? (root.data as Record<string, unknown>)
            : null;
        const refreshedToken =
          (typeof nested?.accessToken === "string" && nested.accessToken.trim()) ||
          (typeof root.accessToken === "string" && root.accessToken.trim()) ||
          null;

        if (refreshedToken) {
          AccessToken = refreshedToken;
          didRefresh = true;
        }
      }
    }
  }

  if (!AccessToken) {
    const loginUrl = new URL("/", request.url);
    loginUrl.searchParams.set(
      "returnTo",
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
    );

    const response = NextResponse.redirect(loginUrl);
    response.cookies.set(ACCESS_TOKEN_COOKIE, "", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 0,
    });
    return response;
  }

  if (didRefresh) {
    request.cookies.set(ACCESS_TOKEN_COOKIE, AccessToken);
  }

  const { Roles } = jwtService.GetRolesFromAccessToken({ Token: AccessToken });
  const pathname = request.nextUrl.pathname;
  const { MaxAgeSeconds } = jwtService.GetTokenMaxAgeSeconds({
    Token: AccessToken,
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
      response.cookies.set(ACCESS_TOKEN_COOKIE, AccessToken, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
        maxAge:
          MaxAgeSeconds && MaxAgeSeconds > 0 ? MaxAgeSeconds : 60 * 60 * 24,
      });
    }

    return response;
  }

  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  if (didRefresh) {
    response.cookies.set(ACCESS_TOKEN_COOKIE, AccessToken, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge:
        MaxAgeSeconds && MaxAgeSeconds > 0 ? MaxAgeSeconds : 60 * 60 * 24,
    });
  }

  return response;
}

export const config = {
  matcher: ["/panel", "/panel/:path*"],
};
