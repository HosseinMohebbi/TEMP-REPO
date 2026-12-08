import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OrderDetailTableItemProps = {
  productId: number;
  providerId: number;
  colorId: number;
  sizeUnitId: number;
  productName: string;
  providerName: string;
  colorName: string;
  sizeName: string;
  count: number;
};

const OrderDetailTableItem = ({
  productName,
  providerName,
  colorName,
  sizeName,
  count,
}: OrderDetailTableItemProps) => {
  return (
    <div className="panel-table-row w-full gap-1">
      <div className="panel-table-col-flex min-w-0 overflow-hidden truncate !text-start font-medium">
        {productName}
      </div>
      <div className="panel-table-col w-40 shrink-0 overflow-hidden truncate !text-start">
        {providerName}
      </div>
      <div className="panel-table-col w-24 shrink-0 overflow-hidden truncate">
        {colorName}
      </div>
      <div className="panel-table-col w-20 shrink-0 overflow-hidden truncate">
        {sizeName}
      </div>
      <div className="panel-table-col w-20 shrink-0 font-semibold text-brand">
        {toPersianDigits(String(count))}
      </div>
    </div>
  );
};

export default OrderDetailTableItem;
