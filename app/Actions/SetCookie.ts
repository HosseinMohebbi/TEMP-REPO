"use server";

import { cookies } from "next/headers";

export const setCookie = async (name: string, value: string) => {
  (await cookies()).set(name, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
};
