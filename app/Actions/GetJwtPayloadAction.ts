import "server-only";

import { cache } from "react";
import { connection } from "next/server";
import { cookies } from "next/headers";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Utils/roleRoutes";
import {
  decodeJwtPayload,
  getValidAccessToken,
  type JwtPayload as AuthJwtPayload,
} from "@/Application/Auth/Utils/jwt";

export type JwtPayload = AuthJwtPayload & {
  sub?: string;
  jti?: string;
  iss?: string;
  aud?: string | string[];
};

export const getJwtPayloadAction = cache(async (): Promise<JwtPayload | null> => {
  await connection();

  const token = getValidAccessToken(
    (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value,
  );
  if (!token) {
    return null;
  }

  return decodeJwtPayload(token) as JwtPayload | null;
});
