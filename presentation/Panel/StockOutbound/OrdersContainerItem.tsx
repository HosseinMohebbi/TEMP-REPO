import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OrdersContainerItemProps = {
  productName: string;
  productCode: string;
  providerName: string;
  requestCount: number;
  unit: string;
  itemCount: number;
  pricingPolicyLabel: string;
  productValue: number;
};

const COL = "shrink-0 px-2 text-center whitespace-nowrap";

const OrdersContainerItem = ({
  productName,
  productCode,
  providerName,
  requestCount,
  unit,
  itemCount,
  pricingPolicyLabel,
  productValue,
}: OrdersContainerItemProps) => {
  return (
    <div className="flex items-center border-b border-border bg-white py-3 text-sm text-foreground">
      <div className={`${COL} w-44 font-medium`}>{productName}</div>
      <div className={`${COL} w-28`}>{productCode}</div>
      <div className={`${COL} w-32`}>{providerName}</div>
      <div className={`${COL} w-28`}>{toPersianDigits(requestCount)}</div>
      <div className={`${COL} w-24`}>{unit}</div>
      <div className={`${COL} w-36`}>{toPersianDigits(itemCount)}</div>
      <div className={`${COL} w-36`}>{pricingPolicyLabel}</div>
      <div className={`${COL} w-36`}>
        {toPersianDigits(productValue.toLocaleString("en-US"))} تومان
      </div>
    </div>
  );
};

export default OrdersContainerItem;
