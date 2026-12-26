import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { GetCartReviewPageItemServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartReviewPageServiceOutputDTO";

export type OrderDetailTableItemProps = GetCartReviewPageItemServiceOutputDTO;

const OrderDetailTableItem = ({
  ProductName,
  ProviderName,
  ColorName,
  SizeName,
  Count,
}: OrderDetailTableItemProps) => {
  return (
    <div className="panel-table-row w-full gap-1">
      <div className="panel-table-col-flex min-w-44 overflow-hidden truncate !text-start font-medium">
        {ProductName}
      </div>
      <div className="panel-table-col-flex min-w-44 overflow-hidden truncate !text-start">
        {ProviderName}
      </div>
      <div className="panel-table-col w-20 shrink-0 overflow-hidden truncate">
        {ColorName}
      </div>
      <div className="panel-table-col w-16 shrink-0 overflow-hidden truncate">
        {SizeName}
      </div>
      <div className="panel-table-col w-16 shrink-0 font-semibold text-brand">
        {toPersianDigits(String(Count))}
      </div>
    </div>
  );
};

export default OrderDetailTableItem;
