import { formatMoneyFa } from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import OrderPricingDetailRow from "./OrderPricingDetailRow";

export type OrderPricingDetailProps = {
  provider: { id: number; name: string };
  groupName?: string;
  colorName?: string;
  sizeName?: string;
  quantity: number;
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
        {/* {hasMax ? (
          <OrderPricingDetailRow
            label="موجودی قابل سفارش"
            value={toPersianDigits(String(maxAvailable))}
          />
        ) : null} */}
      </div>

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
        {/* <OrderPricingDetailRow
          label="مبلغ نهایی"
          value={`${formatMoneyFa(finalTotal)} تومان`}
          highlight
        /> */}
      </div>
    </div>
  );
};

export default OrderPricingDetail;
