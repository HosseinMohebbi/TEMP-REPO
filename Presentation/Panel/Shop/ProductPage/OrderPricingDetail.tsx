import { formatMoneyFa } from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import OrderPricingDetailRow from "./OrderPricingDetailRow";

export type OrderPricingDetailProps = {
  provider: { id: number; name: string };
  groupName?: string;
  colorName?: string;
  sizeName?: string;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  maxAvailable?: number | null;
  productPrice: number;
  groupWalletBalance: number;
  applicantPayable?: number;
  serviceGroupCost: number;
  className?: string;
};

const OrderPricingDetail = ({
  provider,
  groupName,
  colorName,
  sizeName,
  quantity,
  onQuantityChange,
  maxAvailable = null,
  productPrice,
  groupWalletBalance,
  applicantPayable = 0,
  serviceGroupCost,
  className = "",
}: OrderPricingDetailProps) => {
  const hasMax =
    maxAvailable != null && Number.isFinite(maxAvailable) && maxAvailable >= 0;
  const safeQuantity = Number.isFinite(quantity) && quantity > 0 ? quantity : 1;
  const orderTotal = productPrice * safeQuantity;
  const walletTotal = groupWalletBalance * safeQuantity;
  const applicantTotal = applicantPayable * safeQuantity;
  const serviceTotal = serviceGroupCost * safeQuantity;
  const finalTotal = orderTotal - walletTotal + serviceTotal;

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="rounded-2xl bg-brand px-4 py-3 text-white sm:px-5">
        <p className="text-sm font-bold">
          {toPersianDigits(provider.name || "—")}
        </p>
        {groupName ? (
          <p className="mt-1 text-xs text-white/85">
            {toPersianDigits(groupName)}
          </p>
        ) : null}
      </div>

      <div className="px-1">
        <OrderPricingDetailRow
          label="رنگ"
          value={colorName?.trim() ? toPersianDigits(colorName) : "—"}
        />
        <OrderPricingDetailRow
          label="سایز"
          value={sizeName?.trim() ? toPersianDigits(sizeName) : "—"}
        />
        {hasMax ? (
          <OrderPricingDetailRow
            label="موجودی قابل سفارش"
            value={toPersianDigits(String(maxAvailable))}
          />
        ) : null}
      </div>

      <label className="flex flex-col gap-1.5 px-1">
        <span className="text-sm font-medium text-foreground">تعداد</span>
        <input
          type="number"
          min={1}
          max={hasMax ? Math.max(1, maxAvailable) : undefined}
          step={1}
          inputMode="numeric"
          placeholder="تعداد"
          value={Number.isFinite(quantity) && quantity > 0 ? quantity : ""}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (!Number.isFinite(next) || next <= 0) {
              onQuantityChange(0);
              return;
            }

            const floored = Math.floor(next);
            onQuantityChange(
              hasMax ? Math.min(floored, Math.max(0, maxAvailable)) : floored,
            );
          }}
          className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand"
        />
        {hasMax && quantity > maxAvailable ? (
          <span className="text-xs text-red-600">
            حداکثر تعداد قابل سفارش{" "}
            {toPersianDigits(String(maxAvailable))} است.
          </span>
        ) : null}
      </label>

      <div className="px-1">
        <OrderPricingDetailRow
          label="مجموع مبلغ سفارش"
          value={`${formatMoneyFa(orderTotal)} تومان`}
        />
        <OrderPricingDetailRow
          label="قابل پرداخت از کیف اعتبار گروه:"
          value={`${formatMoneyFa(walletTotal)} تومان`}
        />
        <OrderPricingDetailRow
          label="قابل پرداخت توسط درخواست کننده:"
          value={`${formatMoneyFa(applicantTotal)} تومان`}
        />
        <OrderPricingDetailRow
          label="هزینه خدمات"
          value={`${formatMoneyFa(serviceTotal)} تومان`}
          highlight
        />
        <OrderPricingDetailRow
          label="مبلغ نهایی"
          value={`${formatMoneyFa(finalTotal)} تومان`}
          highlight
        />
      </div>
    </div>
  );
};

export default OrderPricingDetail;
