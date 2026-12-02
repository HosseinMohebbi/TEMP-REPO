import "server-only";

import { cache } from "react";
import { connection } from "next/server";
import { cookies } from "next/headers";
import type { JwtPayloadServiceInputDTO } from "@/Application/Auth/DTOs/Input/JwtPayloadServiceInputDTO";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";

export type JwtPayload = JwtPayloadServiceInputDTO & {
  sub?: string;
  jti?: string;
  iss?: string;
  aud?: string | string[];
  firstName?: string;
  lastName?: string;
};

export const getJwtPayloadAction = cache(async (): Promise<JwtPayload | null> => {
  await connection();

  const jwtService = new JwtService();
  const { AccessToken } = jwtService.GetValidAccessToken({
    Token: (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value,
    NowMs: Date.now(),
  });

  if (!AccessToken) {
    return null;
  }

  const { Payload } = jwtService.DecodePayload({ Token: AccessToken });
  return Payload as JwtPayload | null;
});
