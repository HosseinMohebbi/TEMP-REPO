import { formatMoneyFa } from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OrderPricingDetailProps = {
  provider: { id: number; name: string };
  groupName?: string;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  productPrice: number;
  groupWalletBalance: number;
  applicantPayable?: number;
  serviceGroupCost: number;
  className?: string;
};

function Row({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-dashed border-border py-2.5 text-sm last:border-b-0">
      <span className="shrink-0 text-muted">{label}</span>
      <span
        className={`min-w-0 text-end font-bold ${
          highlight ? "text-brand" : "text-foreground"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

const OrderPricingDetail = ({
  provider,
  groupName,
  quantity,
  onQuantityChange,
  productPrice,
  groupWalletBalance,
  applicantPayable = 0,
  serviceGroupCost,
  className = "",
}: OrderPricingDetailProps) => {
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

      <label className="flex flex-col gap-1.5 px-1">
        <span className="text-sm font-medium text-foreground">تعداد</span>
        <input
          type="number"
          min={1}
          step={1}
          inputMode="numeric"
          placeholder="تعداد"
          value={Number.isFinite(quantity) && quantity > 0 ? quantity : ""}
          onChange={(event) => {
            const next = Number(event.target.value);
            onQuantityChange(
              Number.isFinite(next) && next > 0 ? Math.floor(next) : 0,
            );
          }}
          className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand"
        />
      </label>

      <div className="px-1">
        <Row
          label="مجموع مبلغ سفارش"
          value={`${formatMoneyFa(orderTotal)} تومان`}
        />
        <Row
          label="قابل پرداخت از کیف اعتبار گروه:"
          value={`${formatMoneyFa(walletTotal)} تومان`}
        />
        <Row
          label="قابل پرداخت توسط درخواست کننده:"
          value={`${formatMoneyFa(applicantTotal)} تومان`}
        />
        <Row
          label="هزینه خدمات"
          value={`${formatMoneyFa(serviceTotal)} تومان`}
          highlight
        />
        <Row
          label="مبلغ نهایی"
          value={`${formatMoneyFa(finalTotal)} تومان`}
          highlight
        />
      </div>
    </div>
  );
};

export default OrderPricingDetail;
