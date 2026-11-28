import { Suspense } from "react";
import PrintPage from "@/Presentation/Panel/StockOutboundManaging/PrintPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

const PrintFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-white px-4 text-sm text-muted">
    در حال آماده‌سازی برگه چاپ...
  </div>
);

async function PrintContent({ params }: PageProps) {
  const { id } = await params;
  const orderId = Number(id);

  return <PrintPage orderId={orderId} />;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<PrintFallback />}>
      <PrintContent params={params} />
    </Suspense>
  );
}
