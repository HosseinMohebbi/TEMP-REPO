import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type ListItemsProps = {
  orderId: string;
  orderDate: string;
  orderQuantity: number;
  orderUnit: string;
  orderItemQuantity: number;
  orderPaymentAmount: number;
  orderStatus: string;
  orderRecipientName: string;
};

const ListItems = ({
  orderId,
  orderDate,
  orderQuantity,
  orderUnit,
  orderItemQuantity,
  orderPaymentAmount,
  orderStatus,
  orderRecipientName,
}: ListItemsProps) => {
  const formattedAmount = toPersianDigits(
    orderPaymentAmount.toLocaleString("en-US"),
  );

  return (
    <div className="flex items-center border-b border-border bg-white py-3 text-sm text-foreground">
      <div className="w-32 shrink-0 text-center font-bold">{orderId}</div>
      <div className="w-32 shrink-0 text-center">
        {toPersianDigits(orderDate)}
      </div>
      <div className="w-32 shrink-0 text-center">
        {toPersianDigits(orderQuantity)}
      </div>
      <div className="w-32 shrink-0 text-center">{orderUnit}</div>
      <div className="w-32 shrink-0 text-center">
        {toPersianDigits(orderItemQuantity)}
      </div>
      <div className="w-32 shrink-0 text-center">
        {formattedAmount} تومان
      </div>
      <div className="flex w-32 shrink-0 justify-center">
        <span className="inline-flex rounded-full border border-sky-300 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
          {orderStatus}
        </span>
      </div>
      <div className="w-32 shrink-0 text-center">{orderRecipientName}</div>
    </div>
  );
};

export default ListItems;
