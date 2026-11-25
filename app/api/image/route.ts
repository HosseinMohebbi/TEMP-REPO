import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { TokenService } from "@/Application/Auth/Services/TokenService";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export async function GET(request: NextRequest) {
  const fileId = Number(request.nextUrl.searchParams.get("fileId"));

  if (!Number.isFinite(fileId) || fileId <= 0) {
    return NextResponse.json(
      { message: "شناسه فایل نامعتبر است." },
      { status: 400 },
    );
  }

  const cookieStore = await cookies();
  const tokenService = new TokenService();
  const rawToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
  let token = new JwtService().GetValidAccessToken({
    Token: rawToken,
    NowMs: Date.now(),
  }).AccessToken;

  if (!token && rawToken) {
    const { AccessToken: refreshedToken } =
      await tokenService.RefreshAccessToken({ Token: rawToken });
    if (refreshedToken) {
      token = refreshedToken;
      cookieStore.set(
        ACCESS_TOKEN_COOKIE,
        refreshedToken,
        tokenService.GetAccessTokenCookieOptions(),
      );
    }
  }

  const headers = new Headers();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const upstream = await fetch(backendUrl(`/api/IO/getimage/${fileId}`), {
    method: "GET",
    headers,
  });

  if (!upstream.ok) {
    return NextResponse.json(
      { message: "دریافت تصویر ناموفق بود." },
      { status: upstream.status },
    );
  }

  const file = await upstream.arrayBuffer();
  const responseHeaders = new Headers({
    "Content-Type":
      upstream.headers.get("Content-Type") ?? "application/octet-stream",
    "Cache-Control": "private, max-age=3600",
  });

  const contentDisposition = upstream.headers.get("Content-Disposition");
  if (contentDisposition) {
    responseHeaders.set("Content-Disposition", contentDisposition);
  }

  return new NextResponse(file, {
    status: 200,
    headers: responseHeaders,
  });
}
