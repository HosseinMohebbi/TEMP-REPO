"use client";

import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ImageHandler from "@/Presentation/components/ImageHandler";
import PriceChip from "@/Presentation/Panel/Cart/PriceChip";
import QuantityBox from "@/Presentation/Panel/Cart/QuantityBox";
import SpecItem from "@/Presentation/Panel/Cart/SpecItem";
import UnitBadge from "@/Presentation/Panel/Cart/UnitBadge";

export type SingleProductProps = {
  name: string;
  provider: string;
  imageFileId?: number | null;
  count: number;
  unitCount: number;
  size: string;
  color: string;
  brand: string;
  model: string;
  material: string;
  singlePrice: number;
  walletAvailable: number;
  userBill: number;
  serviceGroupCost: number;
  onIncrease: () => void;
  onDecrease: () => void;
  className?: string;
};

const SingleProduct = ({
  name,
  provider,
  imageFileId,
  count,
  unitCount,
  size,
  color,
  brand,
  model,
  material,
  singlePrice,
  walletAvailable,
  userBill,
  serviceGroupCost,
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
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl bg-brand-soft/50 sm:size-16">
            {imageFileId != null && imageFileId > 0 ? (
              <ImageHandler
                fileId={imageFileId}
                alt={name}
                fill
                sizes="64px"
                className="object-contain p-1.5"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-[10px] text-muted">
                بدون تصویر
              </div>
            )}
          </div>

          <div className="min-w-0 space-y-1">
            <h3 className="text-base font-bold leading-7 text-foreground sm:text-lg">
              {toPersianDigits(name)}
            </h3>
            <p className="text-sm text-muted">{toPersianDigits(provider)}</p>
          </div>
        </div>

        <QuantityBox
          quantity={safeCount}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          className="shrink-0"
        />
      </div>

      <div className="mt-4 space-y-3">
        <UnitBadge unitCount={unitCount} />

        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <SpecItem label="سایز" value={size} />
          <SpecItem label="رنگ" value={color} />
          <SpecItem label="برند" value={brand} />
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <SpecItem label="مدل" value={model} />
          <SpecItem label="جنس" value={material} />
        </div>
      </div>

      <div className="mt-4 flex flex-col items-start gap-2">
        <PriceChip label="قیمت کالا" amount={singlePrice * safeCount} />
        <PriceChip
          label="قابل پرداخت از کیف اعتبار گروه"
          amount={walletAvailable * safeCount}
        />
        <PriceChip
          label="قابل پرداخت توسط درخواست کننده"
          amount={userBill * safeCount}
        />
        <PriceChip
          label="هزینه خدمات"
          amount={serviceGroupCost * safeCount}
        />
      </div>
    </article>
  );
};

export default SingleProduct;
