import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type {
  HttpRequestInput,
  HttpResponseOutput,
} from "@/Application/Http/Interfaces/IHttp";
import { TokenService } from "@/Application/Auth/Services/TokenService";
import { executeHttpRequest } from "./executeHttpRequest";

const API_PREFIX = "/api";
const AUTH_REFRESH_PATH = "/Auth/authrefresh";

export class HttpClient implements IHttp {
  fetch = async <TResponse>(
    input: HttpRequestInput,
  ): Promise<HttpResponseOutput<TResponse>> => {
    const route = input.url.startsWith("/") ? input.url : `/${input.url}`;
    const headers = new Headers(input.headers);

    if (!headers.has("Accept")) {
      headers.set("Accept", "application/json");
    }

    let targetUrl = `${API_PREFIX}${route}`;

    if (input.query) {
      const params = new URLSearchParams();

      for (const [key, value] of Object.entries(input.query)) {
        if (value === undefined || value === null) {
          continue;
        }

        params.set(key, String(value));
      }

      const qs = params.toString();
      if (qs) {
        targetUrl = `${targetUrl}?${qs}`;
      }
    }

    const requestInput: HttpRequestInput = {
      ...input,
      headers: Object.fromEntries(headers.entries()),
    };

    const response = await executeHttpRequest<TResponse>({
      targetUrl,
      input: requestInput,
      credentials: "same-origin",
    });

    if (
      response.status !== 401 ||
      /\/?Auth\/authrefresh\/?$/i.test(input.url.split("?")[0] ?? input.url)
    ) {
      return response;
    }

    const refreshResult = await executeHttpRequest<unknown>({
      targetUrl: `${API_PREFIX}${AUTH_REFRESH_PATH}`,
      input: {
        url: AUTH_REFRESH_PATH,
        method: "POST",
        headers: {
          Accept: "application/json",
        },
      },
      credentials: "same-origin",
    });

    let accessToken: string | null = null;

    if (refreshResult.ok && refreshResult.data && typeof refreshResult.data === "object") {
      const root = refreshResult.data as Record<string, unknown>;

      if (root.data && typeof root.data === "object") {
        const nested = root.data as Record<string, unknown>;
        if (
          typeof nested.accessToken === "string" &&
          nested.accessToken.trim()
        ) {
          accessToken = nested.accessToken.trim();
        }
      }

      if (
        !accessToken &&
        typeof root.accessToken === "string" &&
        root.accessToken.trim()
      ) {
        accessToken = root.accessToken.trim();
      }
    }

    if (!accessToken) {
      return response;
    }

    await new TokenService().SaveAccessTokenSession({ Token: accessToken });

    return executeHttpRequest<TResponse>({
      targetUrl,
      input: requestInput,
      credentials: "same-origin",
    });
  };
}
