import { Suspense } from "react";
import BarcodeInputs from "@/Presentation/Panel/StockOutbound/BarcodeConfirm/BarcodeInputs";
import OrdersContainer from "@/Presentation/Panel/StockOutbound/BarcodeConfirm/OrdersContainer";
import ScannedProductsContainer from "@/Presentation/Panel/StockOutbound/BarcodeConfirm/ScannedProductsContainer";

type BarcodeConfirmProps = {
  id: string;
};

const ListFallback = ({ title }: { title: string }) => (
  <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
    <h2 className="mb-4 text-base font-bold text-foreground sm:text-lg">
      {title}
    </h2>
    <p className="px-4 py-8 text-center text-sm text-muted">
      در حال بارگذاری...
    </p>
  </div>
);

const BarcodeConfirm = ({ id }: BarcodeConfirmProps) => {
  const orderId = Number(id);

  if (!Number.isFinite(orderId) || orderId <= 0) {
    return (
      <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
        شناسه سفارش نامعتبر است.
      </p>
    );
  }

  return (
    <div className="space-y-5">
      <BarcodeInputs orderId={orderId} />

      <Suspense fallback={<ListFallback title="اقلام داخل سفارش" />}>
        <OrdersContainer orderId={orderId} />
      </Suspense>

      <Suspense fallback={<ListFallback title="اقلام اسکن‌شده" />}>
        <ScannedProductsContainer orderId={orderId} />
      </Suspense>
    </div>
  );
};

export default BarcodeConfirm;
