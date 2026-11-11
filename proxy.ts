import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getRolesFromAccessToken } from "@/Application/Auth/Utils/jwt";
import {
  ACCESS_TOKEN_COOKIE,
  canAccessAdminPanel,
} from "@/Application/Auth/Utils/roleRoutes";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!accessToken) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const roles = getRolesFromAccessToken(accessToken);
  if (!canAccessAdminPanel(roles)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
