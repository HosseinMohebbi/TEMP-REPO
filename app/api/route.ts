import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";

type ProxyRequest = RequestInit & {
  url: string;
};

export async function POST(request: Request) {
  const { url, ...init } = (await request.json()) as ProxyRequest;

  if (!url) {
    return NextResponse.json({ error: "url is required" }, { status: 400 });
  }

  const cookieStore = await cookies();
  const { AccessToken: token } = new JwtService().GetValidAccessToken({
    Token: cookieStore.get(ACCESS_TOKEN_COOKIE)?.value,
    NowMs: Date.now(),
  });

  const headers = new Headers(init.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const upstream = await fetch(url, {
    ...init,
    headers,
  });

  const responseHeaders = new Headers(upstream.headers);
  responseHeaders.delete("set-cookie");

  const response = new NextResponse(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });

  if (!token) {
    response.cookies.set(ACCESS_TOKEN_COOKIE, "", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 0,
    });
  }

  return response;
}
