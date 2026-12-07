"use client";

import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import SearchButton from "./SearchButton";

export type ProductPickerFilters = {
  SearchQuery: string;
  Status: "" | `${ProductStatus}`;
  PageSize: number;
};

type SearchAndFiltersProps = {
  filters: ProductPickerFilters;
  onChange: (next: ProductPickerFilters) => void;
  onSearch: () => void;
  disabled?: boolean;
  isLoading?: boolean;
};

const STATUS_OPTIONS = [
  { value: "", label: "همه وضعیت‌ها" },
  { value: String(ProductStatus.PENDING), label: "در انتظار تایید" },
  { value: String(ProductStatus.APPROVED), label: "تایید شده" },
  { value: String(ProductStatus.REJECTED), label: "رد شده" },
  { value: String(ProductStatus.NEED_EDIT), label: "نیاز به ویرایش" },
  { value: String(ProductStatus.SUSPENDED), label: "معلق" },
] as const;

const PAGE_SIZE_OPTIONS = [5, 10, 15, 20] as const;

export default function SearchAndFilters({
  filters,
  onChange,
  onSearch,
  disabled = false,
  isLoading = false,
}: SearchAndFiltersProps) {
  return (
    <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-end">
      <label className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">جستجو</span>
        <input
          type="text"
          value={filters.SearchQuery}
          disabled={disabled}
          placeholder="نام کالا، کد کالا یا مدل"
          onChange={(event) => {
            onChange({
              ...filters,
              SearchQuery: event.target.value,
            });
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              onSearch();
            }
          }}
          className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70"
        />
      </label>

      <label className="flex w-full flex-col gap-1.5 sm:w-44">
        <span className="text-sm font-medium text-foreground">وضعیت</span>
        <select
          value={filters.Status}
          disabled={disabled}
          onChange={(event) => {
            onChange({
              ...filters,
              Status: event.target.value as ProductPickerFilters["Status"],
            });
          }}
          className="w-full appearance-none rounded-lg border border-border bg-white bg-[length:1rem] bg-[left_0.85rem_center] bg-no-repeat px-3.5 py-2.5 pe-3 ps-10 text-sm text-foreground outline-none transition-colors focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
          }}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value || "all"} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex w-full flex-col gap-1.5 sm:w-36">
        <span className="text-sm font-medium text-foreground">تعداد در صفحه</span>
        <select
          value={filters.PageSize}
          disabled={disabled}
          onChange={(event) => {
            onChange({
              ...filters,
              PageSize: Number(event.target.value),
            });
          }}
          className="w-full appearance-none rounded-lg border border-border bg-white bg-[length:1rem] bg-[left_0.85rem_center] bg-no-repeat px-3.5 py-2.5 pe-3 ps-10 text-sm text-foreground outline-none transition-colors focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
          }}
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </label>

      <SearchButton
        onClick={onSearch}
        disabled={disabled}
        isLoading={isLoading}
      />
    </div>
  );
}
