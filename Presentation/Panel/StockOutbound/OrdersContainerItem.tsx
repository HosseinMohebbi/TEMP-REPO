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
    <div className="panel-table-row">
      <div className="panel-table-col w-44 font-medium">{productName}</div>
      <div className="panel-table-col w-28">{productCode}</div>
      <div className="panel-table-col w-32">{providerName}</div>
      <div className="panel-table-col w-28">{toPersianDigits(requestCount)}</div>
      <div className="panel-table-col w-24">{unit}</div>
      <div className="panel-table-col w-36">{toPersianDigits(itemCount)}</div>
      <div className="panel-table-col w-36">{pricingPolicyLabel}</div>
      <div className="panel-table-col w-36">
        {toPersianDigits(productValue.toLocaleString("en-US"))} تومان
      </div>
    </div>
  );
};

export default OrdersContainerItem;
