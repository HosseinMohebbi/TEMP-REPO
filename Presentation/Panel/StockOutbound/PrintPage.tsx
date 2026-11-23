import { GetOrderService } from "@/Application/Orders/Services/GetOrderService";
import { GetProductService } from "@/Application/Products/Services/GetProductService";
import type { GetProductServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductServiceOutputDTO";
import { GetOrderOutboundItemsService } from "@/Application/Stocks/Services/GetOrderOutboundItemsService";
import { formatIsoDateFa } from "@/Application/utils/date";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import type { PrintITemProps } from "@/Presentation/Panel/StockOutbound/PrintITem";
import PrintITemsContainer from "@/Presentation/Panel/StockOutbound/PrintITemsContainer";
import PrintPageActions from "@/Presentation/Panel/StockOutbound/PrintPageActions";

export type PrintPageProps = {
  orderId: number;
  documentCode?: string;
  backHref?: string;
  title?: string;
};

const PrintPage = async ({
  orderId,
  documentCode,
  backHref = "/panel/stockoutbound",
  title = "برسان | برگه جمع‌آوری کالا",
}: PrintPageProps) => {
  if (!Number.isFinite(orderId) || orderId <= 0) {
    return (
      <div className="min-h-screen bg-white p-6">
        <p className="text-sm text-red-700">شناسه سفارش نامعتبر است.</p>
      </div>
    );
  }

  const http = new HttpServer();
  let errorMessage: string | null = null;
  let requesterName = "—";
  let requestDate = "—";
  let items: Omit<PrintITemProps, "rowIndex">[] = [];

  try {
    const [order, outbound] = await Promise.all([
      new GetOrderService(http).GetById({ OrderId: orderId }),
      new GetOrderOutboundItemsService(http).GetByOrderId({ OrderId: orderId }),
    ]);

    requesterName = order.PeopleGroupName || order.UserName || "—";
    requestDate = formatIsoDateFa(order.CreatedAt);

    const productService = new GetProductService(http);
    const uniqueProductIds = [
      ...new Set(outbound.Items.map((item) => item.ProductId).filter((id) => id > 0)),
    ];

    const productEntries = await Promise.all(
      uniqueProductIds.map(async (productId) => {
        try {
          const product = await productService.GetById(productId);
          return [productId, product] as const;
        } catch {
          return [productId, null] as const;
        }
      }),
    );

    const productsById = new Map<number, GetProductServiceOutputDTO | null>(
      productEntries,
    );

    items = outbound.Items.map((item) => {
      const product = productsById.get(item.ProductId) ?? null;
      const mainImage =
        product?.Images.find((image) => image.IsMain) ?? product?.Images[0];
      const subGroup =
        product?.Categories.find((category) => category.SubCategory)?.SubCategory
          ?.Name ??
        product?.Categories[0]?.Name ??
        "";

      return {
        productName: item.Name || product?.ProductName || "—",
        productImageUrl: mainImage
          ? `/api/io/image/${mainImage.FileId}`
          : undefined,
        productCode: item.ProductCode || String(item.ProductId),
        subGroup: subGroup || "—",
        brand: "—",
        model: "—",
        serviceCostCategory: product?.ServiceCostCategory?.Name || "—",
        requestCount: item.Count,
        unit: "عدد",
        requestedItemCount: item.Count,
        warehouseName: item.Stock || "—",
        storagePosition: item.StoragePosition || "—",
      };
    });
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت اطلاعات برگه جمع‌آوری ناموفق بود.";
  }

  const resolvedDocumentCode =
    documentCode?.trim() || `SO-${orderId} - ${title}`;

  return (
    <div className="print-sheet min-h-screen bg-white px-4 py-5 sm:px-6 sm:py-6 print:min-h-0 print:px-0 print:py-0">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-5 print:max-w-none print:gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <p className="text-sm font-medium text-muted">{resolvedDocumentCode}</p>
          <PrintPageActions backHref={backHref} />
        </div>

        <div className="space-y-2 border-b border-border pb-4 print:space-y-1 print:pb-2">
          <h1 className="text-xl font-bold text-foreground sm:text-2xl print:text-base">
            {title}
          </h1>
          <p className="text-sm text-foreground print:text-[10px]">
            درخواست‌کننده:{" "}
            <span className="font-medium">{requesterName}</span>
          </p>
          <p className="text-sm text-muted print:text-[10px]">
            تاریخ درخواست: {requestDate}
          </p>
        </div>

        {errorMessage ? (
          <p className="text-sm text-red-700">{errorMessage}</p>
        ) : (
          <PrintITemsContainer
            items={items}
            emptyMessage="هنوز قلم اسکن‌شده‌ای برای این سفارش ثبت نشده است."
          />
        )}
      </div>
    </div>
  );
};

export default PrintPage;
