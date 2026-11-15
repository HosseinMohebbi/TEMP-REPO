import { NextResponse, type NextRequest } from "next/server";
import {
  ACCESS_TOKEN_COOKIE,
  canAccessPanelPath,
  getPanelPathForRoles,
} from "@/Application/Auth/Utils/roleRoutes";
import {
  getRolesFromAccessToken,
  getValidAccessToken,
} from "@/Application/Auth/Utils/jwt";

export function proxy(request: NextRequest) {
  const token = getValidAccessToken(
    request.cookies.get(ACCESS_TOKEN_COOKIE)?.value,
  );

  if (!token) {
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

  const roles = getRolesFromAccessToken(token);
  const pathname = request.nextUrl.pathname;

  if (!canAccessPanelPath(roles, pathname)) {
    const allowedPath = getPanelPathForRoles(roles);
    const redirectUrl = new URL(allowedPath ?? "/", request.url);
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/panel", "/panel/:path*"],
};
