import { Suspense } from "react";
import Content from "@/Presentation/Panel/AdminStock/Product/Content";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page?: string; storagePage?: string }>;
};

function AdminStockProductFallback() {
  return (
    <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
      در حال بارگذاری جزئیات موجودی کالا...
    </div>
  );
}

export default function AdminStockProductPage({
  params,
  searchParams,
}: PageProps) {
  return (
    <Suspense fallback={<AdminStockProductFallback />}>
      <Content params={params} searchParams={searchParams} />
    </Suspense>
  );
}
