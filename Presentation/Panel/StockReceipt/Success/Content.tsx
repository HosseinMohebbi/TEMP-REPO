import { formatIsoDateFa } from "@/Application/utils/date";
import { GetStockReceiptService } from "@/Application/Stocks/Services/GetStockReceiptService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ButtonsContainer from "@/Presentation/Panel/StockReceipt/Success/ButtonsContainer";
import ProductsContainer from "@/Presentation/Panel/StockReceipt/Success/ProductsContainer";
import type { ProductListItemProps } from "@/Presentation/Panel/StockReceipt/Success/ProductListItem";
import type { ReceiptDetailProps } from "@/Presentation/Panel/StockReceipt/Success/ReceiptDetail";
import SuccessFullMessage from "@/Presentation/Panel/StockReceipt/Success/SuccessFullMessage";

type ContentProps = {
  params: Promise<{ id: string }>;
};

const Content = async ({ params }: ContentProps) => {
  const { id } = await params;
  const receiptId = Number(id);

  if (!Number.isFinite(receiptId) || receiptId <= 0) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
        شناسه رسید نامعتبر است.
      </div>
    );
  }

  let errorMessage: string | null = null;
  let items: Omit<ProductListItemProps, "rowIndex">[] = [];
  let receipt: ReceiptDetailProps | null = null;
  let receiptCode = "";

  try {
    const result = await new GetStockReceiptService(new HttpServer()).GetById({
      ReceiptId: receiptId,
    });

    receiptCode = result.ReceiptCode || String(receiptId);

    items = result.ReceivedProducts.map((item) => ({
      productName: item.ProductName || "—",
      productCode: item.ProductCode || "—",
      count: item.Count,
      unit: item.UnitSizeName || "عدد",
      receivedTotal: item.Count,
      warehouseName: item.StockName || result.Stock.Name || "—",
      storagePosition: item.StockPosition || "—",
    }));

    receipt = {
      receivedDate: formatIsoDateFa(result.CreatedAt),
      providerName: result.Provider.Name || "—",
      delivererName: result.DelivererName || "—",
      applicantUserName: result.ApplicantUser.Name || "—",
      productTypeCount: result.ProductTypeCount,
      productsCount: result.ProductsCount,
      destinationStockName: result.Stock.Name || "—",
      sessionNumber: "—",
      description: result.Description || "—",
    };
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت جزئیات رسید انبار ناموفق بود.";
  }

  if (errorMessage || !receipt) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-red-700 shadow-sm">
        {errorMessage ?? "دریافت جزئیات رسید انبار ناموفق بود."}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <SuccessFullMessage receiptCode={receiptCode} />
      <ButtonsContainer />
      <ProductsContainer items={items} receipt={receipt} />
    </div>
  );
};

export default Content;
