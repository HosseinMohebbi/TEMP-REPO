import { GetOrderOutboundItemsService } from "@/Application/Stocks/Services/GetOrderOutboundItemsService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ScannedProductsListItem from "@/Presentation/Panel/StockOutbound/BarcodeConfirm/ScannedProductsListItem";
import SubmitReceiptButton from "@/Presentation/Panel/StockOutbound/SubmitReceiptButton";

type ScannedProductsListProps = {
  orderId: number;
};

const ScannedProductsListHeader = () => {
  return (
    <div className="panel-table-header">
      <div className="panel-table-col w-16">ردیف</div>
      <div className="panel-table-col w-44">نام کالا</div>
      <div className="panel-table-col w-28">کد کالا</div>
      <div className="panel-table-col w-32">تأمین‌کننده</div>
      <div className="panel-table-col w-40">محل انبارش</div>
      <div className="panel-table-col w-28">تعداد اسکن‌شده</div>
      <div className="panel-table-col w-24">عملیات</div>
    </div>
  );
};

const ScannedProductsList = async ({ orderId }: ScannedProductsListProps) => {
  let errorMessage: string | null = null;
  let stockOutboundId: number | null = null;
  let items: Array<{
    id: number;
    productName: string;
    productCode: string;
    providerName: string;
    storageLocation: string;
    scannedCount: number;
  }> = [];

  try {
    const result = await new GetOrderOutboundItemsService(
      new HttpServer(),
    ).GetByOrderId({
      OrderId: orderId,
    });

    stockOutboundId = result.StockOutboundId;
    items = result.Items.map((item) => ({
      id: item.Id,
      productName: item.Name || "—",
      productCode: item.ProductCode || String(item.ProductId),
      providerName: item.Provider || "—",
      storageLocation:
        item.Stock && item.StoragePosition
          ? `${item.Stock} / ${item.StoragePosition}`
          : item.StoragePosition || item.Stock || "—",
      scannedCount: item.Count,
    }));
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت اقلام اسکن‌شده ناموفق بود.";
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-border">
        <div className="min-w-max">
          <ScannedProductsListHeader />

          {errorMessage ? (
            <p className="px-4 py-8 text-center text-sm text-red-700">
              {errorMessage}
            </p>
          ) : items.length > 0 ? (
            items.map((item, index) => (
              <ScannedProductsListItem
                key={item.id}
                stockOutboundItemId={item.id}
                rowIndex={index + 1}
                productName={item.productName}
                productCode={item.productCode}
                providerName={item.providerName}
                storageLocation={item.storageLocation}
                scannedCount={item.scannedCount}
              />
            ))
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">
              هنوز قلم اسکن‌شده‌ای برای این سفارش ثبت نشده است.
            </p>
          )}
        </div>
      </div>

      <SubmitReceiptButton
        stockOutboundId={stockOutboundId}
        disabled={Boolean(errorMessage) || items.length === 0}
      />
    </div>
  );
};

export default ScannedProductsList;
