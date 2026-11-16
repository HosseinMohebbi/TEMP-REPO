import type { NextRequest } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import type { HttpMethod } from "@/Application/Http/Interfaces/IHttp";
import { HttpServer } from "@/Infrastructure/Http/HttpServer";

type ApiProxyRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

const HOP_BY_HOP_HEADERS = new Set([
  "connection",
  "content-length",
  "cookie",
  "host",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailers",
  "transfer-encoding",
  "upgrade",
]);

async function proxyRequest(
  request: NextRequest,
  context: ApiProxyRouteContext,
) {
  try {
    const { path } = await context.params;
    const targetPath = `/${path.join("/")}`;
    const query = Object.fromEntries(request.nextUrl.searchParams.entries());
    const method = request.method.toUpperCase() as HttpMethod;
    const headers = extractForwardHeaders(request.headers);
    const { AccessToken: accessToken } = new JwtService().GetValidAccessToken({
      Token: request.cookies.get(ACCESS_TOKEN_COOKIE)?.value,
    });

    if (accessToken && !headers.authorization && !headers.Authorization) {
      headers.Authorization = `Bearer ${accessToken}`;
    }

    const body = await readRequestBody(request, method);

    const http = new HttpServer();
    const result = await http.fetch<unknown>({
      url: targetPath,
      method,
      query,
      headers,
      body,
    });

    if (typeof result.data === "string") {
      return new Response(result.data, { status: result.status });
    }

    if (result.data === null || result.data === undefined) {
      return new Response(null, { status: result.status });
    }

    return Response.json(result.data, { status: result.status });
  } catch (reason) {
    const message =
      reason instanceof Error ? reason.message : "Unexpected API proxy error";

    return Response.json({ message }, { status: 500 });
  }
}

function extractForwardHeaders(headers: Headers): Record<string, string> {
  const forwarded: Record<string, string> = {};

  headers.forEach((value, key) => {
    if (HOP_BY_HOP_HEADERS.has(key.toLowerCase())) {
      return;
    }

    forwarded[key] = value;
  });

  return forwarded;
}

async function readRequestBody(
  request: NextRequest,
  method: HttpMethod,
): Promise<unknown> {
  if (method === "GET" || method === "DELETE") {
    return undefined;
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType) {
    return undefined;
  }

  if (contentType.includes("application/json")) {
    return request.json();
  }

  const text = await request.text();
  return text.length > 0 ? text : undefined;
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
