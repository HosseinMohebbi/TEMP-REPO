import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { TokenService } from "@/Application/Auth/Services/TokenService";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export type IoKind = "image" | "video" | "file";

const UPLOAD_PATH: Record<IoKind, string> = {
  image: "/api/IO/uploadimage",
  video: "/api/IO/uploadvideo",
  file: "/api/IO/uploadfile",
};

const GET_PATH: Record<IoKind, string> = {
  image: "/api/IO/getimage",
  video: "/api/IO/getvideo",
  file: "/api/IO/getfile",
};

const DELETE_PATH: Record<IoKind, string> = {
  image: "/api/IO/deleteimage",
  video: "/api/IO/deletevideo",
  file: "/api/IO/deletefile",
};

export function resolveIoKind(value: string): IoKind | null {
  if (value === "image" || value === "video" || value === "file") {
    return value;
  }
  return null;
}

async function resolveAccessToken(): Promise<{
  accessToken: string | null;
  didRefresh: boolean;
  refreshFailed: boolean;
}> {
  const cookieStore = await cookies();
  const tokenService = new TokenService();
  const rawToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
  let accessToken = new JwtService().GetValidAccessToken({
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
      cookieStore.set(
        ACCESS_TOKEN_COOKIE,
        "",
        tokenService.GetClearAccessTokenCookieOptions(),
      );
    }
  }

  return { accessToken, didRefresh, refreshFailed };
}

async function getAuthHeaders(): Promise<Headers> {
  const { accessToken } = await resolveAccessToken();
  const headers = new Headers();
  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }
  return headers;
}

export async function proxyIoUpload(kind: IoKind, request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { message: "فایل ارسال نشده است." },
      { status: 400 },
    );
  }

  const upstreamForm = new FormData();
  upstreamForm.append("file", file, file.name);

  const headers = await getAuthHeaders();
  const upstream = await fetch(backendUrl(UPLOAD_PATH[kind]), {
    method: "POST",
    headers,
    body: upstreamForm,
  });

  const body = await upstream.text();
  return new NextResponse(body, {
    status: upstream.status,
    headers: {
      "Content-Type":
        upstream.headers.get("Content-Type") ?? "application/json",
    },
  });
}

export async function proxyIoGet(kind: IoKind, id: number) {
  const headers = await getAuthHeaders();
  const upstream = await fetch(backendUrl(`${GET_PATH[kind]}/${id}`), {
    method: "GET",
    headers,
  });

  const responseHeaders = new Headers();
  const contentType = upstream.headers.get("Content-Type");
  const contentDisposition = upstream.headers.get("Content-Disposition");

  if (contentType) {
    responseHeaders.set("Content-Type", contentType);
  }
  if (contentDisposition) {
    responseHeaders.set("Content-Disposition", contentDisposition);
  }

  return new NextResponse(upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

export async function proxyIoDelete(kind: IoKind, id: number) {
  const headers = await getAuthHeaders();
  const upstream = await fetch(backendUrl(`${DELETE_PATH[kind]}/${id}`), {
    method: "DELETE",
    headers,
  });

  const body = await upstream.text();
  return new NextResponse(body, {
    status: upstream.status,
    headers: {
      "Content-Type":
        upstream.headers.get("Content-Type") ?? "application/json",
    },
  });
}
