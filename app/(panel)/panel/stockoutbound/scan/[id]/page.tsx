import { Suspense } from "react";
import BarcodeConfirm from "@/presentation/Panel/StockOutbound/BarcodeConfirm/BarcodeConfirm";

type PageProps = {
  params: Promise<{ id: string }>;
};

const BarcodeConfirmFallback = () => (
  <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
    در حال بارگذاری...
  </div>
);

async function BarcodeConfirmContent({ params }: PageProps) {
  const { id } = await params;
  return <BarcodeConfirm id={id} />;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<BarcodeConfirmFallback />}>
      <BarcodeConfirmContent params={params} />
    </Suspense>
  );
}
