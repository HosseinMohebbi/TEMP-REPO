import Link from "next/link";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { AdminStockPaginationQuery } from "@/Presentation/Panel/AdminStock/Pagination";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

type PageSizeSelectProps = {
  pageCount: number;
  query?: AdminStockPaginationQuery;
  basePath?: string;
};

const PageSizeSelect = ({
  pageCount,
  query = {},
  basePath = "/panel/admin-stock",
}: PageSizeSelectProps) => {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2 text-sm text-foreground">
      <span>تعداد نمایش در صفحه</span>
      <div className="inline-flex overflow-hidden rounded-lg border border-border bg-white">
        {PAGE_SIZE_OPTIONS.map((size) => {
          const params = new URLSearchParams();
          if (query.searchQuery) {
            params.set("searchQuery", query.searchQuery);
          }
          params.set("pageCount", String(size));
          params.set("page", "1");

          const href = `${basePath}?${params.toString()}`;
          const isActive = size === pageCount;

          return (
            <Link
              key={size}
              href={href}
              className={`px-2.5 py-1.5 transition-colors ${
                isActive
                  ? "bg-brand font-bold text-white"
                  : "hover:bg-surface"
              }`}
            >
              {toPersianDigits(size)}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default PageSizeSelect;
