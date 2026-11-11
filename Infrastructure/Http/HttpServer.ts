import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type {
  HttpRequestInput,
  HttpResponseOutput,
} from "@/Application/Http/Interfaces/IHttp";
import { buildRequestUrl } from "./buildRequestUrl";
import { executeHttpRequest } from "./executeHttpRequest";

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
    const targetUrl = buildRequestUrl(getApiBaseUrl(), input);
    return executeHttpRequest<TResponse>({ targetUrl, input });
  };
}
