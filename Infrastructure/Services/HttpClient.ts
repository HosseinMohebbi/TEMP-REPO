import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";

export class HttpClient implements IHttpMethod {
  Fetch = async (url: string, options?: RequestInit): Promise<Response> => {
    try {
      const headers = options?.headers
        ? Object.fromEntries(new Headers(options.headers).entries())
        : undefined;

      const response = await fetch("/api", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url,
          ...options,
          headers,
        }),
      });

      return response;
    } catch (error) {
      console.error("HTTP request failed:", error);
      throw error;
    }
  };
}
