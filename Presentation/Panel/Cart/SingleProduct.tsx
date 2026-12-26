import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { GetCartPageItemServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartPageServiceOutputDTO";
import ImageHandler from "@/Presentation/components/ImageHandler";
import CartItemQuantityControls from "@/Presentation/Panel/Cart/CartItemQuantityControls";
import PriceChip from "@/Presentation/Panel/Cart/PriceChip";
import RemoveFromCartButton from "@/Presentation/Panel/Cart/RemoveFromCartButton";
import SpecItem from "@/Presentation/Panel/Cart/SpecItem";

export type SingleProductProps = {
  item: GetCartPageItemServiceOutputDTO;
  className?: string;
};

const SingleProduct = ({ item, className = "" }: SingleProductProps) => {
  return (
    <article
      className={`rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-surface sm:size-24">
          {item.ImageFileId != null && item.ImageFileId > 0 ? (
            <ImageHandler
              fileId={item.ImageFileId}
              alt={item.ProductName}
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
                {toPersianDigits(item.ProductName || "کالا")}
              </h3>
              <p className="text-sm text-muted">
                {toPersianDigits(
                  item.ProviderName || `تأمین‌کننده #${item.ProviderId}`,
                )}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 self-start sm:flex-col sm:items-end">
              <CartItemQuantityControls item={item} />
              <RemoveFromCartButton cartItemId={item.CartItemId} />
            </div>
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            <PriceChip label="قیمت واحد" amount={item.UnitPrice} />
            <PriceChip label="خدمات" amount={item.ServiceCost} />
            <PriceChip label="مبلغ نهایی" amount={item.FinalPrice} />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        <SpecItem label="رنگ" value={item.ColorName || "—"} />
        <SpecItem label="سایز" value={item.SizeName || "—"} />
        <SpecItem label="برند" value={item.BrandName || "—"} />
        <SpecItem label="مدل" value={item.ModelName || "—"} />
        <SpecItem label="جنس" value={item.MaterialName || "—"} />
        {item.MaxAvailable != null && item.MaxAvailable >= 0 ? (
          <SpecItem
            label="حداکثر موجودی"
            value={String(item.MaxAvailable)}
            labelClassName="text-sky-600"
            valueClassName="font-bold text-sky-600"
          />
        ) : null}
      </div>
    </article>
  );
};

export default SingleProduct;
