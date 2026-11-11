export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type HttpRequestInput = {
  url: string;
  method?: HttpMethod;
  body?: unknown;
  headers?: Record<string, string>;
  query?: Record<string, string | number | boolean | undefined | null>;
};

export type HttpResponseOutput<TResponse> = {
  data: TResponse;
  status: number;
  ok: boolean;
};

export interface IHttp {
  fetch: <TResponse>(
    input: HttpRequestInput,
  ) => Promise<HttpResponseOutput<TResponse>>;
}
