import Link from "next/link";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OrdersPaginationQuery = {
  orderNumber?: string;
  searchQuery?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  pageCount?: string;
  orderCodeQuery?: string;
  phoneQuery?: string;
  peopleGroupId?: string;
};

type PaginationProps = {
  page: number;
  pageCount: number;
  totalCount: number;
  query?: OrdersPaginationQuery;
  basePath?: string;
};

function buildHref(
  basePath: string,
  page: number,
  query: OrdersPaginationQuery,
  pageCount: number,
): string {
  const params = new URLSearchParams();

  if (query.orderNumber) {
    params.set("orderNumber", query.orderNumber);
  }
  if (query.searchQuery) {
    params.set("searchQuery", query.searchQuery);
  }
  if (query.status) {
    params.set("status", query.status);
  }
  if (query.fromDate) {
    params.set("fromDate", query.fromDate);
  }
  if (query.toDate) {
    params.set("toDate", query.toDate);
  }
  if (query.orderCodeQuery) {
    params.set("orderCodeQuery", query.orderCodeQuery);
  }
  if (query.phoneQuery) {
    params.set("phoneQuery", query.phoneQuery);
  }
  if (query.peopleGroupId) {
    params.set("peopleGroupId", query.peopleGroupId);
  }
  params.set("pageCount", String(pageCount));
  params.set("page", String(page));

  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

const Pagination = ({
  page,
  pageCount,
  totalCount,
  query = {},
  basePath = "/panel/orders",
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
        مجموع {toPersianDigits(totalCount)} سفارش
      </p>

      <div className="flex items-center gap-2">
        {canPrev ? (
          <Link
            href={buildHref(basePath, currentPage - 1, query, pageCount)}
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
                href={buildHref(basePath, pageNumber, query, pageCount)}
                className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-white text-sm transition-colors hover:bg-surface"
              >
                {toPersianDigits(pageNumber)}
              </Link>
            );
          })}
        </div>

        {canNext ? (
          <Link
            href={buildHref(basePath, currentPage + 1, query, pageCount)}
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
