import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Utils/roleRoutes";
import { getValidAccessToken } from "@/Application/Auth/Utils/jwt";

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

  return NextResponse.next();
}

export const config = {
  matcher: ["/panel", "/panel/:path*"],
};
