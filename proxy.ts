import { NextResponse, type NextRequest } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import {
  ACCESS_TOKEN_COOKIE,
  RoleRoutesService,
} from "@/Application/Auth/Services/RoleRoutesService";

export function proxy(request: NextRequest) {
  const jwtService = new JwtService();
  const roleRoutesService = new RoleRoutesService();

  const { AccessToken } = jwtService.GetValidAccessToken({
    Token: request.cookies.get(ACCESS_TOKEN_COOKIE)?.value,
  });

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

  const { Roles } = jwtService.GetRolesFromAccessToken({ Token: AccessToken });
  const pathname = request.nextUrl.pathname;

  if (
    !roleRoutesService.CanAccessPanelPath({ Roles, Pathname: pathname })
      .CanAccess
  ) {
    const { PanelPath } = roleRoutesService.GetPanelPathForRoles({ Roles });
    const redirectUrl = new URL(PanelPath ?? "/", request.url);
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/panel", "/panel/:path*"],
};
