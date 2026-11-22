"use client";

import { useRouter } from "next/navigation";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

const PAGE_SIZE_OPTIONS = [8, 12, 16, 24] as const;

export type PaginationOptionsProps = {
  search?: string;
  categoryId?: number | null;
  pageCount?: number;
  options?: readonly number[];
  label?: string;
  className?: string;
};

function buildHref(input: {
  search?: string;
  categoryId?: number | null;
  pageCount: number;
}): string {
  const params = new URLSearchParams();
  const search = input.search?.trim() ?? "";

  if (search) {
    params.set("search", search);
  }
  if (input.categoryId != null) {
    params.set("categoryId", String(input.categoryId));
  }
  if (input.pageCount !== 8) {
    params.set("pageCount", String(input.pageCount));
  }

  const qs = params.toString();
  return qs ? `/panel/shop?${qs}` : "/panel/shop";
}

const PaginationOptions = ({
  search = "",
  categoryId = null,
  pageCount = 8,
  options = PAGE_SIZE_OPTIONS,
  label = "تعداد نمایش در صفحه",
  className = "",
}: PaginationOptionsProps) => {
  const router = useRouter();

  return (
    <label
      className={`inline-flex items-center gap-2 text-sm text-foreground ${className}`}
    >
      <span className="whitespace-nowrap">{label}</span>
      <span className="relative inline-flex">
        <select
          value={pageCount}
          onChange={(event) => {
            router.push(
              buildHref({
                search,
                categoryId,
                pageCount: Number(event.target.value),
              }),
            );
          }}
          className="appearance-none rounded-xl border border-border bg-white py-1.5 pe-8 ps-3 text-sm text-foreground outline-none transition-colors focus:border-brand"
        >
          {options.map((size) => (
            <option key={size} value={size}>
              {toPersianDigits(size)}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 end-2.5 flex items-center text-muted">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5"
            aria-hidden
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </span>
    </label>
  );
};

export default PaginationOptions;
