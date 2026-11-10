import { cookies } from "next/headers";
import { NextResponse } from "next/server";

type ProxyRequest = RequestInit & {
  url: string;
};

export async function POST(request: Request) {
  const { url, ...init } = (await request.json()) as ProxyRequest;

  if (!url) {
    return NextResponse.json({ error: "url is required" }, { status: 400 });
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const headers = new Headers(init.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const upstream = await fetch(url, {
    ...init,
    headers,
  });

  const responseHeaders = new Headers(upstream.headers);
  responseHeaders.delete("set-cookie");

  return new NextResponse(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}
