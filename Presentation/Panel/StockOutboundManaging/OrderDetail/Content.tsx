import { formatIsoDateFa } from "@/Application/utils/date";
import { GetOrderOutboundItemsService } from "@/Application/Stocks/Services/GetOrderOutboundItemsService";
import { GetOutboundReceiptService } from "@/Application/Stocks/Services/GetOutboundReceiptService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ButtonsContainer from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ButtonsContainer";
import ProductsContainer from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ProductsContainer";
import type { ProductListItemProps } from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ProductListItem";
import type { ReceiptDetailProps } from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ReceiptDetail";
import SuccessFullMessage from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/SuccessFullMessage";

type ContentProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ success?: string }>;
};

const Content = async ({ params, searchParams }: ContentProps) => {
  const { id } = await params;
  const query = await searchParams;
  const orderId = Number(id);
  const showSuccess = query.success === "1";

  if (!Number.isFinite(orderId) || orderId <= 0) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
        شناسه سفارش نامعتبر است.
      </div>
    );
  }

  let errorMessage: string | null = null;
  let items: Omit<ProductListItemProps, "rowIndex">[] = [];
  let receipt: ReceiptDetailProps | null = null;

  try {
    const http = new HttpServer();

    const outboundItems = await new GetOrderOutboundItemsService(
      http,
    ).GetByOrderId({ OrderId: orderId });

    const outboundId = outboundItems.StockOutboundId;
    if (outboundId == null || !Number.isFinite(outboundId) || outboundId <= 0) {
      throw new Error("حواله خروجی برای این سفارش یافت نشد.");
    }

    const result = await new GetOutboundReceiptService(http).GetOutboundReceipt(
      {
        OutboundId: outboundId,
      },
    );

    items = result.Items.map((item) => ({
      productName: item.ProductName || item.PRoductCode || "—",
      productCode: item.PRoductCode || "—",
      requestCount: item.Count,
      unit: "عدد",
      colorName: item.ColorName || "—",
      size: item.SizeName || "—",
      technicalDetails: item.Detail || "—",
      warehouseName: item.StockName || "—",
      storagePosition: item.Position || "—",
    }));

    receipt = {
      createdDate: formatIsoDateFa(result.CreatedDate.toISOString()),
      orderId: result.OrderId,
      ordererUserName: result.OrdererName || "—",
      approverUserName: result.ApproverName || "—",
      productCount: result.ProductsCount,
      stockOutboundId: result.OutboundId,
    };
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت جزئیات حواله خروج ناموفق بود.";
  }

  if (errorMessage || !receipt) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-red-700 shadow-sm">
        {errorMessage ?? "دریافت جزئیات حواله خروج ناموفق بود."}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {showSuccess ? (
        <SuccessFullMessage voucherNumber={receipt.stockOutboundId} />
      ) : null}
      <ButtonsContainer />
      <ProductsContainer items={items} receipt={receipt} />
    </div>
  );
};

export default Content;
