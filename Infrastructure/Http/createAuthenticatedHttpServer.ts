import { cookies } from "next/headers";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import type {
  HttpRequestInput,
  HttpResponseOutput,
  IHttp,
} from "@/Application/Http/Interfaces/IHttp";
import { HttpServer } from "./HttpServer";

export async function createAuthenticatedHttpServer(): Promise<IHttp> {
  const cookieStore = await cookies();
  // Keep expired tokens too so HttpServer can 401 → authrefresh → retry.
  const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
  const http = new HttpServer();

  return {
    fetch: async <TResponse>(
      input: HttpRequestInput,
    ): Promise<HttpResponseOutput<TResponse>> => {
      const headers = { ...input.headers };

      if (accessToken && !headers.Authorization && !headers.authorization) {
        headers.Authorization = `Bearer ${accessToken}`;
      }

      return http.fetch({
        ...input,
        headers,
      });
    },
  };
}
