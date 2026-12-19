"use client";

import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { CreateOrderCartItem } from "@/Domain/CartContext";
import ImageHandler from "@/Presentation/components/ImageHandler";
import PriceChip from "@/Presentation/Panel/Cart/PriceChip";
import QuantityBox from "@/Presentation/Panel/Cart/QuantityBox";
import RemoveFromCartButton from "@/Presentation/Panel/Cart/RemoveFromCartButton";
import SpecItem from "@/Presentation/Panel/Cart/SpecItem";

export type SingleProductProps = {
  cartItemId?: number;
  productId: number;
  productName: string;
  imageFileId?: number | null;
  provider: string;
  providerId: number;
  count: number;
  colorId: number;
  colorName: string;
  sizeUnitId: number;
  sizeName: string;
  unitPrice: number;
  serviceCost: number;
  finalPrice: number;
  maxAvailable?: number | null;
  increaseDisabled?: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
  className?: string;
};

const SingleProduct = ({
  cartItemId,
  productId,
  productName,
  imageFileId,
  provider,
  providerId,
  count,
  colorId,
  colorName,
  sizeUnitId,
  sizeName,
  unitPrice,
  serviceCost,
  finalPrice,
  maxAvailable,
  increaseDisabled = false,
  onIncrease,
  onDecrease,
  className = "",
}: SingleProductProps) => {
  const safeCount = Number.isFinite(count) && count > 0 ? count : 1;

  const cartItem: CreateOrderCartItem = {
    cartItemId,
    productId,
    providerId,
    count: safeCount,
    colorId,
    sizeUnitId,
  };

  return (
    <article
      className={`rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-surface sm:size-24">
          {imageFileId != null && imageFileId > 0 ? (
            <ImageHandler
              fileId={imageFileId}
              alt={productName}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-xs text-muted">
              بدون تصویر
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3 className="wrap-break-word text-base font-bold leading-7 text-foreground sm:text-lg">
                {toPersianDigits(productName || "کالا")}
              </h3>
              <p className="text-sm text-muted">
                {toPersianDigits(provider || `تأمین‌کننده #${providerId}`)}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 self-start sm:flex-col sm:items-end">
              <QuantityBox
                quantity={safeCount}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                increaseDisabled={increaseDisabled}
              />
              <RemoveFromCartButton item={cartItem} />
            </div>
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            <PriceChip label="قیمت واحد" amount={unitPrice} />
            <PriceChip label="خدمات" amount={serviceCost} />
            <PriceChip label="مبلغ نهایی" amount={finalPrice} />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        <SpecItem label="رنگ" value={colorName || "—"} />
        <SpecItem label="سایز" value={sizeName || "—"} />
        {maxAvailable != null && maxAvailable >= 0 ? (
          <SpecItem label="حداکثر موجودی" value={String(maxAvailable)} />
        ) : null}
      </div>
    </article>
  );
};

export default SingleProduct;
