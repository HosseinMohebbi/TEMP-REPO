import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type {
  HttpRequestInput,
  HttpResponseOutput,
} from "@/Application/Http/Interfaces/IHttp";
import { executeHttpRequest } from "./executeHttpRequest";

const API_PREFIX = "/api";

export class HttpClient implements IHttp {
  fetch = async <TResponse>(
    input: HttpRequestInput,
  ): Promise<HttpResponseOutput<TResponse>> => {
    const route = input.url.startsWith("/") ? input.url : `/${input.url}`;
    const headers = new Headers(input.headers);

    if (!headers.has("Accept")) {
      headers.set("Accept", "application/json");
    }

    const targetUrl = appendQuery(`${API_PREFIX}${route}`, input.query);

    return executeHttpRequest<TResponse>({
      targetUrl,
      input: {
        ...input,
        headers: Object.fromEntries(headers.entries()),
      },
      credentials: "same-origin",
    });
  };
}

function appendQuery(
  route: string,
  query: HttpRequestInput["query"],
): string {
  if (!query) {
    return route;
  }

  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) {
      continue;
    }

    params.set(key, String(value));
  }

  const qs = params.toString();
  return qs ? `${route}?${qs}` : route;
}
