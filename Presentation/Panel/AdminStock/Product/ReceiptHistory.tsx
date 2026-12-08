import { GetReceiptHistoryService } from "@/Application/Stocks/Services/GetReceiptHistoryService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import Pagination from "@/Presentation/Panel/AdminStock/Pagination";
import ReceiptHistoryTable from "@/Presentation/Panel/AdminStock/Product/ReceiptHistoryTable";
import type { ReceiptHistoryTableItemProps } from "@/Presentation/Panel/AdminStock/Product/ReceiptHistoryTableItem";

const PAGE_SIZE = 10;

type Props = {
  productId: number;
  page?: number;
  storagePage?: number;
};

const ReceiptHistory = async ({
  productId,
  page = 1,
  storagePage = 1,
}: Props) => {
  let errorMessage: string | null = null;
  let items: ReceiptHistoryTableItemProps[] = [];
  let totalCount = 0;
  let currentPage = Math.max(1, page);

  try {
    const history = await new GetReceiptHistoryService(
      new HttpServer(),
    ).GetHistory({
      ProductId: productId,
      Page: currentPage,
      PageSize: PAGE_SIZE,
    });

    items = history.Items.map((item) => ({
      id: item.Id,
      receiptCode: item.ReceiptCode,
      providerName: item.ProviderName,
      receiptCreatedAt: item.ReceiptCreatedAt,
      productColor: item.ProductColor,
      productSizes: item.ProductSizes,
      count: item.Count,
      productSizeUnit: item.ProductSizeUnit,
    }));
    totalCount = history.TotalCount;
    currentPage = history.Page;
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت تاریخچه رسید ناموفق بود.";
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground">
        تاریخچه رسید
      </h2>

      {errorMessage ? (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </p>
      ) : (
        <>
          <ReceiptHistoryTable items={items} />
          <Pagination
            page={currentPage}
            pageCount={PAGE_SIZE}
            totalCount={totalCount}
            basePath={`/panel/admin-stock/${productId}`}
            itemLabel="قلم"
            pageParam="page"
            includePageCount={false}
            query={{
              storagePage: String(storagePage),
            }}
          />
        </>
      )}
    </section>
  );
};

export default ReceiptHistory;
