import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Utils/roleRoutes";
import {
  decodeJwtPayload,
  getValidAccessToken,
} from "@/Application/Auth/Utils/jwt";

export type JwtPayload = {
  sub?: string;
  jti?: string;
  exp?: number;
  iss?: string;
  aud?: string | string[];
  role?: string | string[];
  [key: string]: unknown;
};

export const getJwtPayload = cache(async (): Promise<JwtPayload | null> => {
  const token = getValidAccessToken(
    (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value,
  );
  if (!token) {
    return null;
  }

  return decodeJwtPayload(token) as JwtPayload | null;
});
