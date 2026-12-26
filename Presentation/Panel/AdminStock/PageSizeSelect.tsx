"use client";

import { useRouter } from "next/navigation";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { AdminStockPaginationQuery } from "@/Presentation/Panel/AdminStock/Pagination";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50] as const;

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
  const router = useRouter();

  return (
    <div className="flex flex-wrap items-center justify-end gap-2 text-sm text-foreground">
      <label className="inline-flex items-center gap-2">
        تعداد نمایش در صفحه
        <select
          value={pageCount}
          onChange={(event) => {
            const size = Number(event.target.value);
            const params = new URLSearchParams();

            if (query.searchQuery) {
              params.set("searchQuery", query.searchQuery);
            }
            params.set("pageCount", String(size));
            params.set("page", "1");

            router.push(`${basePath}?${params.toString()}`);
          }}
          className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-sm outline-none focus:border-brand"
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <option key={size} value={size}>
              {toPersianDigits(size)}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
};

export default PageSizeSelect;
