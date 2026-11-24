import { cookies } from "next/headers";
import { connection } from "next/server";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import type { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { AuthRepository } from "@/Infrastructure/Repositories/AuthRepository";

const UNAUTHORIZED_MESSAGE = "وارد نشده‌اید. لطفاً دوباره وارد شوید.";

export class HttpServer implements IHttpMethod {
  Fetch = async (url: string, options?: RequestInit): Promise<Response> => {
    try {
      await connection();
      const accessToken = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value;
      const response = await this.send(url, options, accessToken);

      if (response.status !== 401) {
        return response;
      }

      // Login 401 carries credential errors from the backend — do not rewrite them.
      if (this.isAuthLoginUrl(url)) {
        return response;
      }

      if (this.isAuthRefreshUrl(url) || !accessToken) {
        return this.unauthorizedResponse();
      }

      let refreshedAccessToken: string | null = null;

      try {
        const refreshResult = await new AuthRepository(
          this.createRawHttp(`Bearer ${accessToken}`),
        ).AuthRefresh();
        refreshedAccessToken = refreshResult.accessToken.trim() || null;
      } catch {
        refreshedAccessToken = null;
      }

      if (!refreshedAccessToken) {
        return this.unauthorizedResponse();
      }

      await this.setAccessTokenCookie(refreshedAccessToken);

      const retryResponse = await this.send(
        url,
        options,
        refreshedAccessToken,
      );

      if (retryResponse.status === 401) {
        return this.unauthorizedResponse();
      }

      return retryResponse;
    } catch (error) {
      console.error("HTTP request failed:", error);
      throw error;
    }
  };

  private send = async (
    url: string,
    options: RequestInit | undefined,
    accessToken: string | undefined,
  ): Promise<Response> => {
    const headers = new Headers(options?.headers);

    if (
      accessToken &&
      !headers.has("Authorization") &&
      !headers.has("authorization")
    ) {
      headers.set("Authorization", `Bearer ${accessToken}`);
    }

    return fetch(url, {
      ...options,
      headers,
      cache: "no-store",
    });
  };

  private createRawHttp = (authorization: string): IHttpMethod => ({
    Fetch: async (url, options) => {
      const headers = new Headers(options?.headers);

      if (!headers.has("Authorization") && !headers.has("authorization")) {
        headers.set("Authorization", authorization);
      }

      return fetch(url, {
        ...options,
        headers,
        cache: "no-store",
      });
    },
  });

  private isAuthLoginUrl = (url: string): boolean =>
    /\/api\/Auth\/login\/?$/i.test(url.split("?")[0] ?? url);

  private isAuthRefreshUrl = (url: string): boolean =>
    /\/api\/Auth\/authrefresh\/?$/i.test(url.split("?")[0] ?? url);

  private unauthorizedResponse = (): Response => {
    const body: ApiResponse<null> = {
      statusCode: 401,
      data: null,
      errors: [UNAUTHORIZED_MESSAGE],
    };

    return new Response(JSON.stringify(body), {
      status: 401,
      headers: {
        "Content-Type": "application/json",
      },
    });
  };

  private setAccessTokenCookie = async (accessToken: string) => {
    const { MaxAgeSeconds } = new JwtService().GetTokenMaxAgeSeconds({
      Token: accessToken,
      NowMs: Date.now(),
    });

    (await cookies()).set(ACCESS_TOKEN_COOKIE, accessToken, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge:
        MaxAgeSeconds && MaxAgeSeconds > 0 ? MaxAgeSeconds : 60 * 60 * 24,
    });
  };
}
