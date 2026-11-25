"use server";

import { cookies } from "next/headers";
import { ACCESS_TOKEN_COOKIE_MAX_AGE_SECONDS } from "@/Application/Auth/Services/RoleRoutesService";

type SetCookieOptions = {
  maxAge?: number;
};

export const setCookieAction = async (
  name: string,
  value: string,
  options?: SetCookieOptions,
) => {
  (await cookies()).set(name, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge:
      options?.maxAge && options.maxAge > 0
        ? options.maxAge
        : ACCESS_TOKEN_COOKIE_MAX_AGE_SECONDS,
    path: "/",
  });
};
