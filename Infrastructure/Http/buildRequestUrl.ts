import type { HttpRequestInput } from "@/Application/Http/Interfaces/IHttp";

export function buildRequestUrl(
  baseUrl: string,
  input: Pick<HttpRequestInput, "url" | "query">,
): string {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const normalizedPath = input.url.replace(/^\//, "");
  const url = new URL(normalizedPath, normalizedBase);

  if (input.query) {
    for (const [key, value] of Object.entries(input.query)) {
      if (value === undefined || value === null) {
        continue;
      }

      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}
