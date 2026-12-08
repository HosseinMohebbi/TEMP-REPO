import { GetProductStoragePositionsService } from "@/Application/Stocks/Services/GetProductStoragePositionsService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import Pagination from "@/Presentation/Panel/AdminStock/Pagination";
import StoragePositionsTable from "@/Presentation/Panel/AdminStock/Product/StoragePositionsTable";
import type { StoragePositionsTableItemProps } from "@/Presentation/Panel/AdminStock/Product/StoragePositionsTableItem";

const PAGE_SIZE = 10;

type Props = {
  productId: number;
  page?: number;
  receiptPage?: number;
  unit?: string;
};

const StoragePositions = async ({
  productId,
  page = 1,
  receiptPage = 1,
  unit = "عدد",
}: Props) => {
  let errorMessage: string | null = null;
  let items: StoragePositionsTableItemProps[] = [];
  let totalCount = 0;
  let currentPage = Math.max(1, page);

  try {
    const result = await new GetProductStoragePositionsService(
      new HttpServer(),
    ).GetByProductId({
      ProductId: productId,
      Page: currentPage,
      PageSize: PAGE_SIZE,
    });

    items = result.Stocks.map((stock) => ({
      id: stock.Id,
      stockName: stock.StockName,
      totalCount: stock.TotalCount,
      unit,
      positions: stock.Positions.map((position) => ({
        id: position.Id,
        name: position.StorePosition,
        count: position.Count,
      })),
    }));
    totalCount = result.TotalCount;
    currentPage = result.Page;
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت موقعیت‌های انبارش ناموفق بود.";
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground">
        موقعیت‌های انبارش
      </h2>

      {errorMessage ? (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </p>
      ) : (
        <>
          <StoragePositionsTable items={items} />
          <Pagination
            page={currentPage}
            pageCount={PAGE_SIZE}
            totalCount={totalCount}
            basePath={`/panel/admin-stock/${productId}`}
            itemLabel="انبار"
            pageParam="storagePage"
            includePageCount={false}
            query={{
              page: String(receiptPage),
            }}
          />
        </>
      )}
    </section>
  );
};

export default StoragePositions;
