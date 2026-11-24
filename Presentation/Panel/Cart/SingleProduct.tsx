"use client";

import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import QuantityBox from "@/Presentation/Panel/Cart/QuantityBox";
import SpecItem from "@/Presentation/Panel/Cart/SpecItem";

export type SingleProductProps = {
  productId: number;
  provider: string;
  providerId: number;
  count: number;
  colorId: number;
  sizeUnitId: number;
  maxCount?: number;
  onIncrease: () => void;
  onDecrease: () => void;
  className?: string;
};

const SingleProduct = ({
  productId,
  provider,
  providerId,
  count,
  colorId,
  sizeUnitId,
  maxCount,
  onIncrease,
  onDecrease,
  className = "",
}: SingleProductProps) => {
  const safeCount = Number.isFinite(count) && count > 0 ? count : 1;

  return (
    <article
      className={`rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="text-base font-bold leading-7 text-foreground sm:text-lg">
            کالا #{toPersianDigits(String(productId))}
          </h3>
          <p className="text-sm text-muted">
            {toPersianDigits(provider || `تأمین‌کننده #${providerId}`)}
          </p>
        </div>

        <QuantityBox
          quantity={safeCount}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          className="shrink-0"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        <SpecItem label="شناسه تأمین‌کننده" value={String(providerId)} />
        <SpecItem label="رنگ" value={String(colorId)} />
        <SpecItem label="سایز" value={String(sizeUnitId)} />
        {maxCount != null && maxCount > 0 ? (
          <SpecItem label="سقف سفارش" value={String(maxCount)} />
        ) : null}
      </div>
    </article>
  );
};

export default SingleProduct;
