import Link from "next/link";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type AdminStockPaginationQuery = {
  searchQuery?: string;
  pageCount?: string;
  page?: string;
  storagePage?: string;
};

type PaginationProps = {
  page: number;
  pageCount: number;
  totalCount: number;
  query?: AdminStockPaginationQuery;
  basePath?: string;
  itemLabel?: string;
  pageParam?: "page" | "storagePage";
  includePageCount?: boolean;
};

function buildHref(
  basePath: string,
  page: number,
  query: AdminStockPaginationQuery,
  pageCount: number,
  pageParam: "page" | "storagePage",
  includePageCount: boolean,
): string {
  const params = new URLSearchParams();

  if (query.searchQuery) {
    params.set("searchQuery", query.searchQuery);
  }
  if (includePageCount) {
    params.set("pageCount", query.pageCount ?? String(pageCount));
  }
  if (pageParam !== "page" && query.page) {
    params.set("page", query.page);
  }
  if (pageParam !== "storagePage" && query.storagePage) {
    params.set("storagePage", query.storagePage);
  }
  params.set(pageParam, String(page));

  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

const Pagination = ({
  page,
  pageCount,
  totalCount,
  query = {},
  basePath = "/panel/admin-stock",
  itemLabel = "کالا",
  pageParam = "page",
  includePageCount = true,
}: PaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageCount));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-1 pt-4 text-sm text-foreground">
      <p className="text-muted">
        صفحه {toPersianDigits(currentPage)} از {toPersianDigits(totalPages)}
        {" · "}
        مجموع {toPersianDigits(totalCount)} {itemLabel}
      </p>

      <div className="flex items-center gap-2">
        {canPrev ? (
          <Link
            href={buildHref(
              basePath,
              currentPage - 1,
              query,
              pageCount,
              pageParam,
              includePageCount,
            )}
            className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-3 py-2 transition-colors hover:bg-surface"
          >
            قبلی
          </Link>
        ) : (
          <span className="inline-flex cursor-not-allowed items-center justify-center rounded-xl border border-border px-3 py-2 opacity-50">
            قبلی
          </span>
        )}

        <div className="flex items-center gap-1">
          {pages.map((pageNumber) => {
            const isActive = pageNumber === currentPage;

            return isActive ? (
              <span
                key={pageNumber}
                className="inline-flex size-9 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white"
              >
                {toPersianDigits(pageNumber)}
              </span>
            ) : (
              <Link
                key={pageNumber}
                href={buildHref(
                  basePath,
                  pageNumber,
                  query,
                  pageCount,
                  pageParam,
                  includePageCount,
                )}
                className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-white text-sm transition-colors hover:bg-surface"
              >
                {toPersianDigits(pageNumber)}
              </Link>
            );
          })}
        </div>

        {canNext ? (
          <Link
            href={buildHref(
              basePath,
              currentPage + 1,
              query,
              pageCount,
              pageParam,
              includePageCount,
            )}
            className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-3 py-2 transition-colors hover:bg-surface"
          >
            بعدی
          </Link>
        ) : (
          <span className="inline-flex cursor-not-allowed items-center justify-center rounded-xl border border-border px-3 py-2 opacity-50">
            بعدی
          </span>
        )}
      </div>
    </div>
  );
};

export default Pagination;
