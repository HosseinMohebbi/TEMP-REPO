import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { TokenService } from "@/Application/Auth/Services/TokenService";

type ProxyRequest = RequestInit & {
  url: string;
};

const isAuthRefreshUrl = (url: string): boolean =>
  /\/api\/Auth\/authrefresh\/?$/i.test(url.split("?")[0] ?? url);

const isAuthLoginUrl = (url: string): boolean =>
  /\/api\/Auth\/login\/?$/i.test(url.split("?")[0] ?? url);

export async function POST(request: Request) {
  const { url, ...init } = (await request.json()) as ProxyRequest;

  if (!url) {
    return NextResponse.json({ error: "url is required" }, { status: 400 });
  }

  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
  const jwtService = new JwtService();
  const tokenService = new TokenService();
  let accessToken = jwtService.GetValidAccessToken({
    Token: rawToken,
    NowMs: Date.now(),
  }).AccessToken;
  let didRefresh = false;
  let refreshFailed = false;

  if (!accessToken && rawToken) {
    const { AccessToken: refreshedToken } =
      await tokenService.RefreshAccessToken({ Token: rawToken });
    if (refreshedToken) {
      accessToken = refreshedToken;
      didRefresh = true;
      cookieStore.set(
        ACCESS_TOKEN_COOKIE,
        refreshedToken,
        tokenService.GetAccessTokenCookieOptions(),
      );
    } else {
      refreshFailed = true;
    }
  }

  const headers = new Headers(init.headers);

  if (
    accessToken &&
    !headers.has("Authorization") &&
    !headers.has("authorization")
  ) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  let upstream = await fetch(url, {
    ...init,
    headers,
  });

  if (
    upstream.status === 401 &&
    rawToken &&
    !didRefresh &&
    !isAuthRefreshUrl(url) &&
    !isAuthLoginUrl(url)
  ) {
    const { AccessToken: refreshedToken } =
      await tokenService.RefreshAccessToken({ Token: rawToken });
    if (refreshedToken) {
      accessToken = refreshedToken;
      didRefresh = true;
      cookieStore.set(
        ACCESS_TOKEN_COOKIE,
        refreshedToken,
        tokenService.GetAccessTokenCookieOptions(),
      );
      headers.set("Authorization", `Bearer ${refreshedToken}`);
      upstream = await fetch(url, {
        ...init,
        headers,
      });
    } else {
      refreshFailed = true;
    }
  }

  const responseHeaders = new Headers(upstream.headers);
  responseHeaders.delete("set-cookie");

  const response = new NextResponse(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });

  if (didRefresh && accessToken) {
    response.cookies.set(
      ACCESS_TOKEN_COOKIE,
      accessToken,
      tokenService.GetAccessTokenCookieOptions(),
    );
  } else if (refreshFailed) {
    response.cookies.set(
      ACCESS_TOKEN_COOKIE,
      "",
      tokenService.GetClearAccessTokenCookieOptions(),
    );
  }

  return response;
}
