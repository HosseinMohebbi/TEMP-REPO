import { GetAllOrdersForOutboundingService } from "@/Application/Orders/Services/GetAllOrdersForOutboundingService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import OrdersListHeader from "@/Presentation/Panel/StockOutbound/BarcodeConfirm/OrdersListHeader";
import OrdersListItem from "@/Presentation/Panel/StockOutbound/BarcodeConfirm/OrdersListItem";

type OrdersListContainerProps = {
  orderId: number;
};

const OrdersListContainer = async ({ orderId }: OrdersListContainerProps) => {
  let errorMessage: string | null = null;
  let items: Array<{
    id: number;
    productName: string;
    productCode: string;
    providerName: string;
    colorName: string;
    sizeName: string;
    requiredCount: number;
    scannedCount: number;
    remainingCount: number;
    isScanned: boolean;
  }> = [];

  try {
    const result = await new GetAllOrdersForOutboundingService(
      new HttpServer(),
    ).GetAll({
      OrderId: orderId,
    });

    items = result.Items.map((item) => ({
      id: item.Id,
      productName: item.Name || "—",
      productCode: item.ProductCode || String(item.ProductId),
      providerName: item.Provider || "—",
      colorName: item.ColorName || "—",
      sizeName: item.SizeName || "—",
      requiredCount: item.Count,
      scannedCount: item.StockOutboundCount,
      remainingCount: item.RemainingCount,
      isScanned: item.Status,
    }));
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت اقلام سفارش برای خروج انبار ناموفق بود.";
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <div className="min-w-max">
        <OrdersListHeader />

        {errorMessage ? (
          <p className="px-4 py-8 text-center text-sm text-red-700">
            {errorMessage}
          </p>
        ) : items.length > 0 ? (
          items.map((item, index) => (
            <OrdersListItem
              key={item.id}
              rowIndex={index + 1}
              productName={item.productName}
              productCode={item.productCode}
              providerName={item.providerName}
              colorName={item.colorName}
              sizeName={item.sizeName}
              requiredCount={item.requiredCount}
              scannedCount={item.scannedCount}
              remainingCount={item.remainingCount}
              isScanned={item.isScanned}
            />
          ))
        ) : (
          <p className="px-4 py-8 text-center text-sm text-muted">
            قلمی برای این سفارش یافت نشد.
          </p>
        )}
      </div>
    </div>
  );
};

export default OrdersListContainer;
