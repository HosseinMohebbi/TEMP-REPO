import {
  proxyIoUpload,
  resolveIoKind,
} from "@/app/api/io/_shared";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{
    kind: string;
  }>;
};

export async function POST(request: Request, context: RouteContext) {
  const { kind: rawKind } = await context.params;
  const kind = resolveIoKind(rawKind);

  if (!kind) {
    return NextResponse.json({ message: "نوع فایل نامعتبر است." }, { status: 400 });
  }

  return proxyIoUpload(kind, request);
}
