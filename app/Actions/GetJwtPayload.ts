"server only";

import { cache } from "react";
import { cookies } from "next/headers";

export type JwtPayload = {
  sub?: string;
  jti?: string;
  exp?: number;
  iss?: string;
  aud?: string | string[];
  role?: string | string[];
  [key: string]: unknown;
};

const decodeJwtPayload = (token: string): JwtPayload => {
  const parts = token.split(".");
  if (parts.length < 2 || !parts[1]) {
    throw new Error("توکن نامعتبر است.");
  }

  const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "=",
  );
  const json = Buffer.from(padded, "base64").toString("utf8");
  const payload: JwtPayload = JSON.parse(json);
  return payload;
};

export const getJwtPayload = cache(async (): Promise<JwtPayload | null> => {
  const token = (await cookies()).get("token")?.value;
  if (!token) {
    return null;
  }

  try {
    return decodeJwtPayload(token);
  } catch {
    return null;
  }
});
