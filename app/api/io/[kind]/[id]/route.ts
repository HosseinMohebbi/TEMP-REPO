import {
  proxyIoDelete,
  proxyIoGet,
  resolveIoKind,
} from "@/app/api/io/_shared";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{
    kind: string;
    id: string;
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { kind: rawKind, id: rawId } = await context.params;
  const kind = resolveIoKind(rawKind);
  const id = Number(rawId);

  if (!kind || !Number.isFinite(id) || id <= 0) {
    return NextResponse.json({ message: "درخواست نامعتبر است." }, { status: 400 });
  }

  return proxyIoGet(kind, id);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { kind: rawKind, id: rawId } = await context.params;
  const kind = resolveIoKind(rawKind);
  const id = Number(rawId);

  if (!kind || !Number.isFinite(id) || id <= 0) {
    return NextResponse.json({ message: "درخواست نامعتبر است." }, { status: 400 });
  }

  return proxyIoDelete(kind, id);
}
