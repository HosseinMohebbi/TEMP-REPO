import { cookies } from "next/headers";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Utils/roleRoutes";
import { getValidAccessToken } from "@/Application/Auth/Utils/jwt";
import type {
  HttpRequestInput,
  HttpResponseOutput,
  IHttp,
} from "@/Application/Http/Interfaces/IHttp";
import { HttpServer } from "./HttpServer";

export async function createAuthenticatedHttpServer(): Promise<IHttp> {
  const cookieStore = await cookies();
  const accessToken = getValidAccessToken(
    cookieStore.get(ACCESS_TOKEN_COOKIE)?.value,
  );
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
