import type { ButtonHTMLAttributes } from "react";
import Link from "next/link";
import {
  formatMoneyFa,
  getDiscountPercent,
} from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ImageHandler from "@/presentation/components/ImageHandler";
import PurchaseButton from "./PurchaseButton";

export type ProductCardProps = {
  productId?: number;
  title: string;
  category?: string | null;
  subCategory?: string | null;
  availableCount?: number | null;
  ourPrice?: number | null;
  realPrice?: number | null;
  serviceFee?: number | null;
  unitLabel?: string;
  imageFileId?: number | null;
  purchaseLabel?: string;
  className?: string;
  onPurchase?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  purchaseDisabled?: boolean;
};

const ProductCard = ({
  productId,
  title,
  category,
  subCategory,
  availableCount,
  ourPrice,
  realPrice,
  serviceFee,
  unitLabel = "تکی",
  imageFileId,
  purchaseLabel = "ثبت سفارش",
  className = "",
  onPurchase,
  purchaseDisabled = false,
}: ProductCardProps) => {
  const categoryParts = [category?.trim(), subCategory?.trim()].filter(
    Boolean,
  );
  const categoryText = categoryParts.join(" / ");
  const discount = getDiscountPercent(realPrice, ourPrice);
  const hasDiscount =
    discount != null && realPrice != null && realPrice > 0;

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm ${className}`}
    >
      <div className="relative aspect-[4/3] bg-brand-soft/60">
        <span className="absolute top-3 start-3 z-10 rounded-lg bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand">
          {unitLabel}
        </span>

        {imageFileId != null && imageFileId > 0 ? (
          <ImageHandler
            fileId={imageFileId}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-contain p-5"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            بدون تصویر
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="min-w-0 space-y-2">
          <h2 className="line-clamp-2 text-base font-bold leading-7 text-foreground">
            {toPersianDigits(title)}
          </h2>

          <div className="flex items-start justify-between gap-3 text-sm">
            <p className="min-w-0 flex-1 line-clamp-1 text-muted">
              {categoryText ? toPersianDigits(categoryText) : "—"}
            </p>
            {availableCount != null ? (
              <p className="shrink-0 font-medium text-brand">
                موجودی: {toPersianDigits(availableCount.toLocaleString("en-US"))}{" "}
                عدد
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-auto space-y-3 border-t border-border pt-3">
          <div className="space-y-1.5">
            {hasDiscount ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                  ٪{toPersianDigits(discount)}
                </span>
                <span className="text-sm text-muted line-through">
                  {formatMoneyFa(realPrice)} تومان
                </span>
              </div>
            ) : null}

            <p className="text-lg font-bold text-foreground sm:text-xl">
              {ourPrice != null ? `${formatMoneyFa(ourPrice)} تومان` : "—"}
            </p>

            {serviceFee != null ? (
              <p className="text-xs text-muted sm:text-sm">
                هزینه خدمات به‌ازای هر عدد{" "}
                <span className="font-bold text-foreground">
                  {formatMoneyFa(serviceFee)}
                </span>{" "}
                تومان
              </p>
            ) : null}
          </div>

          {productId != null && productId > 0 && !onPurchase ? (
            <Link
              href={`/panel/shop/product/${productId}`}
              className="inline-flex h-11 w-full items-center justify-center rounded-full bg-brand px-6 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
            >
              {purchaseLabel}
            </Link>
          ) : (
            <PurchaseButton
              label={purchaseLabel}
              disabled={purchaseDisabled}
              onClick={onPurchase}
            />
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
