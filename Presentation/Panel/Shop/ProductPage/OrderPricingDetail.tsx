import { formatMoneyFa } from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OrderPricingDetailProps = {
  provider: { id: number; name: string };
  groupName?: string;
  orderCount: number;
  selectedItemsCount?: number;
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
  productPrice,
  groupWalletBalance,
  applicantPayable = 0,
  serviceGroupCost,
  className = "",
}: OrderPricingDetailProps) => {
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
        <Row
          label="مجموع مبلغ سفارش"
          value={`${formatMoneyFa(productPrice)} تومان`}
        />
        <Row
          label="قابل پرداخت از کیف اعتبار گروه:"
          value={`${formatMoneyFa(groupWalletBalance)} تومان`}
        />
        <Row
          label="قابل پرداخت توسط درخواست کننده:"
          value={`${formatMoneyFa(applicantPayable)} تومان`}
        />
        <Row
          label="هزینه خدمات"
          value={`${formatMoneyFa(serviceGroupCost)} تومان`}
          highlight
        />
      </div>
    </div>
  );
};

export default OrderPricingDetail;
