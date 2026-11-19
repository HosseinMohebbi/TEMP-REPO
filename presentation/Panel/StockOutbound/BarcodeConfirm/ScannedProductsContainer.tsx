import ScannedProductsList from "@/presentation/Panel/StockOutbound/BarcodeConfirm/ScannedProductsList";

type ScannedProductsContainerProps = {
  orderId: number;
};

const ScannedProductsContainer = ({
  orderId,
}: ScannedProductsContainerProps) => {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground sm:text-lg">
        اقلام اسکن‌شده
      </h2>

      <ScannedProductsList orderId={orderId} />
    </div>
  );
};

export default ScannedProductsContainer;
