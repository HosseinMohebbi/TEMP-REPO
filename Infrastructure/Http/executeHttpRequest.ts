import type {
  HttpMethod,
  HttpRequestInput,
  HttpResponseOutput,
} from "@/Application/Http/Interfaces/IHttp";

type ExecuteHttpRequestOptions = {
  targetUrl: string;
  input: HttpRequestInput;
  credentials?: RequestCredentials;
};

export async function executeHttpRequest<TResponse>({
  targetUrl,
  input,
  credentials,
}: ExecuteHttpRequestOptions): Promise<HttpResponseOutput<TResponse>> {
  const method: HttpMethod = input.method ?? "GET";
  const headers = new Headers(input.headers);
  const hasBody = input.body !== undefined && method !== "GET";

  if (hasBody && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(targetUrl, {
    method,
    headers,
    body: hasBody ? JSON.stringify(input.body) : undefined,
    cache: "no-store",
    credentials,
  });

  const data = (await parseResponseBody(response)) as TResponse;

  return {
    data,
    status: response.status,
    ok: response.ok,
  };
}

async function parseResponseBody(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  return text.length > 0 ? text : null;
}
