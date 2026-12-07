import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OrdersContainerItemProps = {
  productName: string;
  productCode: string;
  providerName: string;
  requestCount: number;
  unit: string;
  colorName: string;
  sizeName: string;
};

const OrdersContainerItem = ({
  productName,
  productCode,
  providerName,
  requestCount,
  unit,
  colorName,
  sizeName,
}: OrdersContainerItemProps) => {
  return (
    <div className="panel-table-row w-full">
      <div className="panel-table-col-flex min-w-40 !text-start font-medium">
        {productName}
      </div>
      <div className="panel-table-col-flex-sm min-w-28">{productCode}</div>
      <div className="panel-table-col-flex min-w-32">{providerName}</div>
      <div className="panel-table-col-flex-sm min-w-28">
        {toPersianDigits(requestCount)}
      </div>
      <div className="panel-table-col-flex-sm min-w-20">{unit}</div>
      <div className="panel-table-col-flex-sm min-w-24">{colorName}</div>
      <div className="panel-table-col-flex-sm min-w-24">{sizeName}</div>
    </div>
  );
};

export default OrdersContainerItem;
