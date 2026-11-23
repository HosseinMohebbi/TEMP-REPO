import { cookies } from "next/headers";
import { connection } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type {
  HttpRequestInput,
  HttpResponseOutput,
} from "@/Application/Http/Interfaces/IHttp";
import { buildRequestUrl } from "./buildRequestUrl";
import { executeHttpRequest } from "./executeHttpRequest";

const AUTH_REFRESH_PATH = "/Auth/authrefresh";

function getApiBaseUrl(): string {
  const apiBaseUrl = process.env.API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error("API_BASE_URL is not configured.");
  }

  return apiBaseUrl;
}

export class HttpServer implements IHttp {
  fetch = async <TResponse>(
    input: HttpRequestInput,
  ): Promise<HttpResponseOutput<TResponse>> => {
    await connection();
    const targetUrl = buildRequestUrl(getApiBaseUrl(), input);
    const response = await executeHttpRequest<TResponse>({ targetUrl, input });

    if (
      response.status !== 401 ||
      /\/?Auth\/authrefresh\/?$/i.test(input.url.split("?")[0] ?? input.url)
    ) {
      return response;
    }

    const accessToken = await this.refreshAccessToken(input.headers);
    if (!accessToken) {
      return response;
    }

    const cookieStore = await cookies();
    const { MaxAgeSeconds } = new JwtService().GetTokenMaxAgeSeconds({
      Token: accessToken,
      NowMs: Date.now(),
    });

    cookieStore.set(ACCESS_TOKEN_COOKIE, accessToken, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge:
        MaxAgeSeconds && MaxAgeSeconds > 0 ? MaxAgeSeconds : 60 * 60 * 24,
    });

    return executeHttpRequest<TResponse>({
      targetUrl,
      input: {
        ...input,
        headers: {
          ...input.headers,
          Authorization: `Bearer ${accessToken}`,
        },
      },
    });
  };

  private refreshAccessToken = async (
    headers?: Record<string, string>,
  ): Promise<string | null> => {
    const refreshHeaders: Record<string, string> = {
      Accept: "application/json",
    };

    const authorization =
      headers?.Authorization ?? headers?.authorization ?? undefined;

    if (authorization) {
      refreshHeaders.Authorization = authorization;
    }

    const result = await executeHttpRequest<unknown>({
      targetUrl: buildRequestUrl(getApiBaseUrl(), {
        url: AUTH_REFRESH_PATH,
      }),
      input: {
        url: AUTH_REFRESH_PATH,
        method: "POST",
        headers: refreshHeaders,
      },
    });

    if (!result.ok || !result.data || typeof result.data !== "object") {
      return null;
    }

    const root = result.data as Record<string, unknown>;

    if (root.data && typeof root.data === "object") {
      const nested = root.data as Record<string, unknown>;
      if (typeof nested.accessToken === "string" && nested.accessToken.trim()) {
        return nested.accessToken.trim();
      }
    }

    if (typeof root.accessToken === "string" && root.accessToken.trim()) {
      return root.accessToken.trim();
    }

    return null;
  };
}
