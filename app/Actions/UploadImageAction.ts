"use server";

import { cookies } from "next/headers";
import type { UploadImageServiceOutputDTO } from "@/Application/IO/DTOs/Output/UploadImageServiceOutputDTO";
import { UploadImageService } from "@/Application/IO/Services/UploadImageService";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";

async function createHttpWithAuth(): Promise<IHttpMethod> {
  const { AccessToken: accessToken } = new JwtService().GetValidAccessToken({
    Token: (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value,
    NowMs: Date.now(),
  });
  const http = new HttpServer();

  return {
    Fetch: async (url, options) => {
      const headers = new Headers(options?.headers);

      if (
        accessToken &&
        !headers.has("Authorization") &&
        !headers.has("authorization")
      ) {
        headers.set("Authorization", `Bearer ${accessToken}`);
      }

      return http.Fetch(url, {
        ...options,
        headers,
      });
    },
  };
}

export async function uploadImageAction(
  formData: FormData,
): Promise<UploadImageServiceOutputDTO> {
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return {
      Success: false,
      Message: "فایل ارسال نشده است.",
      data: null,
    };
  }

  const http = await createHttpWithAuth();
  return new UploadImageService(http).Upload({ File: file });
}
