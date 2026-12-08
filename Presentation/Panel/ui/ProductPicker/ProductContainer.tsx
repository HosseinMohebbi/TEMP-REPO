"use client";

import type { GetAllProductsItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetAllProductsServiceOutputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ProductItem from "./ProductItem";

type ProductContainerProps = {
  products: GetAllProductsItemServiceOutputDTO[];
  selectedIds: number[];
  disabled?: boolean;
  isLoading?: boolean;
  error?: string | null;
  page: number;
  totalPages: number;
  onSelect: (product: GetAllProductsItemServiceOutputDTO) => void;
  onPageChange: (page: number) => void;
};

export default function ProductContainer({
  products,
  selectedIds,
  disabled = false,
  isLoading = false,
  error = null,
  page,
  totalPages,
  onSelect,
  onPageChange,
}: ProductContainerProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="max-h-56 space-y-2 overflow-y-auto rounded-lg border border-border bg-surface/40 p-2">
        {isLoading ? (
          <p className="px-2 py-4 text-center text-sm text-muted">
            در حال بارگذاری کالاها...
          </p>
        ) : error ? (
          <p className="px-2 py-4 text-center text-sm text-red-600">{error}</p>
        ) : products.length === 0 ? (
          <p className="px-2 py-4 text-center text-sm text-muted">
            کالایی یافت نشد. فیلترها را تنظیم و جستجو کنید.
          </p>
        ) : (
          products.map((product) => (
            <ProductItem
              key={product.Id}
              product={product}
              selected={selectedIds.includes(product.Id)}
              disabled={disabled}
              onSelect={onSelect}
            />
          ))
        )}
      </div>

      {totalPages > 1 ? (
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={disabled || isLoading || page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            قبلی
          </button>
          <span className="text-xs text-muted">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </span>
          <button
            type="button"
            disabled={disabled || isLoading || page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            بعدی
          </button>
        </div>
      ) : null}
    </div>
  );
}
