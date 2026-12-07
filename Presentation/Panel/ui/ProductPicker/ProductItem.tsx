"use client";

import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import type { GetAllProductsItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetAllProductsServiceOutputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { getProductStatusLabel } from "@/Domain/Contents/ProductContent";

type ProductItemProps = {
  product: GetAllProductsItemServiceOutputDTO;
  selected: boolean;
  disabled?: boolean;
  onSelect: (product: GetAllProductsItemServiceOutputDTO) => void;
};

export default function ProductItem({
  product,
  selected,
  disabled = false,
  onSelect,
}: ProductItemProps) {
  return (
    <button
      type="button"
      disabled={disabled || selected}
      onClick={() => onSelect(product)}
      className={`flex w-full flex-col gap-1 rounded-lg border px-3 py-2.5 text-start transition-colors ${
        selected
          ? "cursor-default border-brand bg-brand-soft"
          : "cursor-pointer border-border bg-white hover:border-brand hover:bg-brand-soft/60"
      } disabled:cursor-not-allowed disabled:opacity-70`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="min-w-0 truncate text-sm font-medium text-foreground">
          {toPersianDigits(product.ProductName || "—")}
        </p>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] ${
            product.Status === ProductStatus.APPROVED
              ? "bg-brand-soft text-brand"
              : product.Status === ProductStatus.PENDING
                ? "bg-amber-50 text-amber-800"
                : product.Status === ProductStatus.REJECTED
                  ? "bg-red-50 text-red-700"
                  : "bg-surface text-muted"
          }`}
        >
          {getProductStatusLabel(product.Status)}
        </span>
      </div>
      <p className="truncate text-xs text-muted">
        کد: {toPersianDigits(product.ProductCode || "—")}
      </p>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
        {product.MainCategory?.Name ? (
          <span>دسته: {toPersianDigits(product.MainCategory.Name)}</span>
        ) : null}
        {product.SubCategory?.Name ? (
          <span>زیردسته: {toPersianDigits(product.SubCategory.Name)}</span>
        ) : null}
        {product.ProductBrand?.Name ? (
          <span>برند: {toPersianDigits(product.ProductBrand.Name)}</span>
        ) : null}
      </div>
      {selected ? (
        <span className="text-xs font-medium text-brand">انتخاب شده</span>
      ) : null}
    </button>
  );
}
