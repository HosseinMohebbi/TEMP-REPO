import { GetOrderService } from "@/Application/Orders/Services/GetOrderService";
import { GetOrderFullDetailService } from "@/Application/Orders/Services/GetOrderFullDetailService";
import type { GetOrderItemOutputDTO } from "@/Application/Orders/DTOs/Outputs/GetOrderOutputDTO";
import { GetProductAllStocksAndPositionsService } from "@/Application/Stocks/Services/GetProductAllStocksAndPositionsService";
import type { GetProductAllStocksAndPositionsProductItemServiceOutputDTO } from "@/Application/Stocks/DTOs/Output/GetProductAllStocksAndPositionsServiceOutputDTO";
import { formatIsoDateFa } from "@/Application/utils/date";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import type { PrintITemProps } from "@/Presentation/Panel/StockOutbound/PrintITem";
import PrintITemsContainer from "@/Presentation/Panel/StockOutbound/PrintITemsContainer";
import PrintPageActions from "@/Presentation/Panel/StockOutbound/PrintPageActions";

const formatStoragePosition = (name: string, count: number) => {
  const trimmed = name.trim();
  if (!trimmed) {
    return "—";
  }

  return `${trimmed} (${toPersianDigits(count)})`;
};

export type PrintPageProps = {
  orderId: number;
  documentCode?: string;
  backHref?: string;
  title?: string;
};

const normalize = (value: string | null | undefined) =>
  (value ?? "").trim().toLowerCase();

const detailKey = (
  productCode: string | null | undefined,
  colorName: string | null | undefined,
  sizeName: string | null | undefined,
) =>
  `${normalize(productCode)}|${normalize(colorName)}|${normalize(sizeName)}`;

function matchVariants(
  orderItem: GetOrderItemOutputDTO,
  variants: GetProductAllStocksAndPositionsProductItemServiceOutputDTO[],
): GetProductAllStocksAndPositionsProductItemServiceOutputDTO[] {
  const color = normalize(orderItem.ColorName);
  const size = normalize(orderItem.SizeName);

  const exact = variants.filter((variant) => {
    const variantColor = normalize(variant.ColorName);
    const variantSize = normalize(variant.SizeName);
    const colorMatch = !color || !variantColor || variantColor === color;
    const sizeMatch = !size || !variantSize || variantSize === size;
    return colorMatch && sizeMatch;
  });

  return exact.length > 0 ? exact : variants;
}

function expandOrderItemRows(
  orderItem: GetOrderItemOutputDTO,
  variants: GetProductAllStocksAndPositionsProductItemServiceOutputDTO[],
  technicalDetails: string,
): Omit<PrintITemProps, "rowIndex">[] {
  const matched = matchVariants(orderItem, variants);
  const rows: Omit<PrintITemProps, "rowIndex">[] = [];

  if (matched.length === 0) {
    rows.push({
      productName: orderItem.ProductName || "—",
      productCode: orderItem.ProductCode || "—",
      brand: "—",
      model: "—",
      requestCount: orderItem.Count,
      unit: "—",
      colorName: orderItem.ColorName || "—",
      sizeName: orderItem.SizeName || "—",
      technicalDetails: technicalDetails || "—",
      warehouseName: "—",
      storagePosition: "—",
    });
    return rows;
  }

  for (const variant of matched) {
    const base = {
      productName: variant.Name || orderItem.ProductName || "—",
      productImageUrl:
        variant.PictureFileId > 0
          ? `/api/io/image/${variant.PictureFileId}`
          : undefined,
      productCode: variant.ProductCode || orderItem.ProductCode || "—",
      brand: variant.BrandName || "—",
      model: variant.Type || "—",
      requestCount: orderItem.Count,
      unit: variant.UnitName || "—",
      colorName: variant.ColorName || orderItem.ColorName || "—",
      sizeName: variant.SizeName || orderItem.SizeName || "—",
      technicalDetails: technicalDetails || "—",
    };

    if (variant.Stocks.length === 0) {
      rows.push({
        ...base,
        warehouseName: "—",
        storagePosition: "—",
      });
      continue;
    }

    for (const stock of variant.Stocks) {
      if (stock.Positions.length === 0) {
        rows.push({
          ...base,
          warehouseName: stock.Name || "—",
          storagePosition: "—",
        });
        continue;
      }

      for (const position of stock.Positions) {
        rows.push({
          ...base,
          warehouseName: stock.Name || "—",
          storagePosition: formatStoragePosition(
            position.Name || "",
            position.Count,
          ),
        });
      }
    }
  }

  return rows;
}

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
    const [order, fullDetail] = await Promise.all([
      new GetOrderService(http).GetById({ OrderId: orderId }),
      new GetOrderFullDetailService(http).GetById({ OrderId: orderId }),
    ]);

    requesterName =
      fullDetail.UserDetail.PeopleGroupName ||
      fullDetail.UserDetail.FullName ||
      order.PeopleGroupName ||
      order.UserName ||
      "—";
    requestDate = formatIsoDateFa(order.CreatedAt);

    const technicalByKey = new Map<string, string>();
    for (const detailItem of fullDetail.Items) {
      technicalByKey.set(
        detailKey(detailItem.ProductCode, detailItem.ColorName, detailItem.Size),
        detailItem.TechnicalDetails?.trim() || "",
      );
    }

    const uniqueProductIds = [
      ...new Set(
        order.Items.map((item) => item.ProductId).filter((id) => id > 0),
      ),
    ];

    const stocksService = new GetProductAllStocksAndPositionsService(http);
    const variantsByProductId = new Map<
      number,
      GetProductAllStocksAndPositionsProductItemServiceOutputDTO[]
    >();

    await Promise.all(
      uniqueProductIds.map(async (productId) => {
        try {
          const result = await stocksService.GetByProductId({
            ProductId: productId,
          });
          variantsByProductId.set(productId, result.Items);
        } catch {
          variantsByProductId.set(productId, []);
        }
      }),
    );

    items = order.Items.flatMap((orderItem) => {
      const variants = variantsByProductId.get(orderItem.ProductId) ?? [];
      const technicalDetails =
        technicalByKey.get(
          detailKey(
            orderItem.ProductCode,
            orderItem.ColorName,
            orderItem.SizeName,
          ),
        ) || "";

      return expandOrderItemRows(orderItem, variants, technicalDetails);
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
            emptyMessage="انبار و موقعیتی برای اقلام این سفارش یافت نشد."
          />
        )}
      </div>
    </div>
  );
};

export default PrintPage;
