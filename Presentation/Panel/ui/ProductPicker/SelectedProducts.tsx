"use client";

import { X } from "lucide-react";
import type { GetAllProductsItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetAllProductsServiceOutputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type SelectedProductsProps = {
  products: GetAllProductsItemServiceOutputDTO[];
  disabled?: boolean;
  onRemove: (productId: number) => void;
};

export default function SelectedProducts({
  products,
  disabled = false,
  onRemove,
}: SelectedProductsProps) {
  if (products.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border px-3 py-2.5 text-sm text-muted">
        هنوز کالایی انتخاب نشده است.
      </p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {products.map((product) => (
        <li
          key={product.Id}
          className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-brand/30 bg-brand-soft px-2.5 py-1 text-xs text-brand"
        >
          <span className="min-w-0 truncate">
            {toPersianDigits(product.ProductName || `کالا ${product.Id}`)}
          </span>
          <button
            type="button"
            disabled={disabled}
            aria-label="حذف کالا"
            onClick={() => onRemove(product.Id)}
            className="inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full text-brand transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            <X className="size-3" aria-hidden strokeWidth={2.5} />
          </button>
        </li>
      ))}
    </ul>
  );
}
