import { GetAdminStockListService } from "@/Application/Stocks/Services/GetAdminStockListService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import type { AdminStockPageSearchParams } from "@/Presentation/Panel/AdminStock/AdminStockPage";
import ListContainer from "@/Presentation/Panel/AdminStock/ListContainer";
import type { ListItemsProps } from "@/Presentation/Panel/AdminStock/ListItems";
import PageSizeSelect from "@/Presentation/Panel/AdminStock/PageSizeSelect";
import Pagination from "@/Presentation/Panel/AdminStock/Pagination";
import TopBar from "@/Presentation/Panel/AdminStock/TopBar";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50] as const;

type AdminStockListProps = {
  searchParams: Promise<AdminStockPageSearchParams>;
};

function resolvePageCount(value: string | undefined): number {
  const parsed = Number(value);
  return PAGE_SIZE_OPTIONS.includes(
    parsed as (typeof PAGE_SIZE_OPTIONS)[number],
  )
    ? parsed
    : 10;
}

const AdminStockList = async ({ searchParams }: AdminStockListProps) => {
  const params = await searchParams;
  const pageCount = resolvePageCount(params.pageCount);
  const searchQuery =
    params.searchQuery?.trim() ||
    params.productName?.trim() ||
    params.productCode?.trim() ||
    "";
  const page = Math.max(1, Number(params.page) || 1);

  let items: ListItemsProps[] = [];
  let totalCount = 0;
  let currentPage = page;
  let errorMessage: string | null = null;

  try {
    const result = await new GetAdminStockListService(
      new HttpServer(),
    ).GetList({
      PageNumber: page,
      PageSize: pageCount,
      SearchQuery: searchQuery || undefined,
    });

    items = result.Items.map((item) => ({
      id: item.Id,
      productName: item.Name,
      productCode: item.ProductCode,
      pictureFileId: item.ImageFileId,
      count: item.Count,
      stocks: item.Stocks.map((stock) => ({
        id: stock.Id,
        name: stock.Name,
        totalCount: stock.TotalCount,
        positions: stock.Positions.map((position) => ({
          id: position.Id,
          name: position.Name,
          count: position.Count,
        })),
      })),
    }));
    totalCount = result.TotalCount;
    currentPage = result.PageNumber;
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت لیست موجودی ناموفق بود.";
  }

  const query = {
    searchQuery: searchQuery || undefined,
    pageCount: String(pageCount),
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <TopBar searchQuery={searchQuery} pageCount={pageCount} />

      <div className="mt-5">
        <PageSizeSelect pageCount={pageCount} query={query} />
      </div>

      {errorMessage ? (
        <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-3">
        <ListContainer items={items} />
      </div>

      <Pagination
        page={currentPage}
        pageCount={pageCount}
        totalCount={totalCount}
        query={query}
      />
    </div>
  );
};

export default AdminStockList;
