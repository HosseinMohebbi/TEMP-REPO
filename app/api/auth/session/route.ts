import { NextResponse } from "next/server";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { TokenService } from "@/Application/Auth/Services/TokenService";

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

    const tokenService = new TokenService();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(
      ACCESS_TOKEN_COOKIE,
      accessToken,
      tokenService.GetAccessTokenCookieOptions({
        MaxAgeSeconds: body.maxAge,
      }),
    );

    return response;
  } catch {
    return Response.json({ message: "Invalid session payload." }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(
    ACCESS_TOKEN_COOKIE,
    "",
    new TokenService().GetClearAccessTokenCookieOptions(),
  );
  return response;
}
