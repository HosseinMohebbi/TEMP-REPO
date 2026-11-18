import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OrderItemProps = {
  requesterName: string;
  orderDate: string;
  status: string;
};

const OrderItem = ({ requesterName, orderDate, status }: OrderItemProps) => {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0 text-right">
        <p className="text-sm font-bold text-foreground sm:text-base">
          نام درخواست‌کننده: {requesterName}
        </p>
        <p className="mt-1 text-sm text-muted">
          تاریخ سفارش: {toPersianDigits(orderDate)}
        </p>
      </div>

      <span className="inline-flex shrink-0 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
        {status}
      </span>
    </div>
  );
};

export default OrderItem;
