import { NextResponse } from "next/server";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";

type SessionBody = {
  accessToken?: string;
  maxAge?: number;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SessionBody;
    const accessToken = body.accessToken?.trim();

    if (!accessToken) {
      return Response.json(
        { message: "accessToken is required." },
        { status: 400 },
      );
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set(ACCESS_TOKEN_COOKIE, accessToken, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: body.maxAge && body.maxAge > 0 ? body.maxAge : 60 * 60 * 24,
    });

    return response;
  } catch {
    return Response.json({ message: "Invalid session payload." }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ACCESS_TOKEN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
  });
  return response;
}
