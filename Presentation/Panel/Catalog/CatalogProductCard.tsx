"use client";

import { ShoppingBag } from "lucide-react";
import type { GetCatalogProductsItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetCatalogProductsServiceOutputDTO";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import {
  formatMoneyFa,
  getDiscountPercent,
  getProductUnitBadgeLabel,
} from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ImageHandler from "@/Presentation/components/ImageHandler";

function getBadgeClassName(unit: ProductUnit | null | undefined): string {
  if (unit == null) {
    return "bg-amber-500 text-white";
  }

  switch (unit) {
    case ProductUnit.PACK:
    case ProductUnit.HALF_DOZEN:
    case ProductUnit.CARTON:
      return "bg-brand text-white";
    case ProductUnit.PAIR:
      return "bg-sky-600 text-white";
    default:
      return "bg-amber-500 text-white";
  }
}

type CatalogProductCardProps = {
  product: GetCatalogProductsItemServiceOutputDTO;
};

export function CatalogProductCard({ product }: CatalogProductCardProps) {
  const discount = getDiscountPercent(product.RealPrice, product.OurPrice);
  const subtitleParts = [
    product.ProductBrand?.Name?.trim() || "",
    product.SubCategoryType?.Name?.trim() || product.Type?.trim() || "",
  ].filter(Boolean);
  const subtitle = subtitleParts.join(" | ");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <div className="relative aspect-[4/3] bg-surface">
        <span
          className={`absolute top-3 right-3 z-10 rounded-lg px-2.5 py-1 text-xs font-bold ${getBadgeClassName(product.ProductUnit)}`}
        >
          {getProductUnitBadgeLabel(product.ProductUnit)}
        </span>

        {product.MainImageFileId ? (
          <ImageHandler
            fileId={product.MainImageFileId}
            alt={product.ProductName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-contain p-4"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            بدون تصویر
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="min-w-0">
          <h2 className="line-clamp-2 text-sm font-bold leading-6 text-foreground sm:text-[15px]">
            {toPersianDigits(product.ProductName || "—")}
          </h2>
          {subtitle ? (
            <p className="mt-1 line-clamp-1 text-xs text-muted sm:text-sm">
              {toPersianDigits(subtitle)}
            </p>
          ) : null}
        </div>

        {product.AvailableCount != null ? (
          <p className="text-xs text-muted sm:text-sm">
            موجودی: {toPersianDigits(product.AvailableCount)} عدد
          </p>
        ) : null}

        <div className="mt-auto space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {product.RealPrice != null &&
            discount != null &&
            product.RealPrice > 0 ? (
              <span className="text-xs text-muted line-through sm:text-sm">
                {formatMoneyFa(product.RealPrice)} تومان
              </span>
            ) : null}

            {discount != null ? (
              <span className="rounded-md bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
                {toPersianDigits(discount)}٪
              </span>
            ) : null}
          </div>

          <p className="text-base font-bold text-foreground sm:text-lg">
            {product.OurPrice != null
              ? `${formatMoneyFa(product.OurPrice)} تومان`
              : "—"}
          </p>
        </div>

        <button
          type="button"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
        >
          <ShoppingBag className="size-4" aria-hidden strokeWidth={2} />
          ثبت سفارش
        </button>
      </div>
    </article>
  );
}
