import Link from "next/link";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type ListItemsProps = {
  orderId: string;
  orderDate: string;
  orderQuantity: number;
  orderUnit: string;
  orderItemQuantity: number;
  orderPaymentAmount: number;
  postCode: string;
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
  postCode,
  orderStatus,
  orderRecipientName,
}: ListItemsProps) => {
  const formattedAmount = toPersianDigits(
    orderPaymentAmount.toLocaleString("en-US"),
  );

  return (
    <div className="grid w-full grid-cols-10 items-center border-b border-border bg-white py-2 text-xs text-foreground">
      <div className="min-w-0 break-words px-2 text-center font-bold">
        {orderId}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(orderDate)}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(orderQuantity)}
      </div>
      <div className="min-w-0 break-words px-2 text-center">{orderUnit}</div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(orderItemQuantity)}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {formattedAmount} تومان
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {postCode ? toPersianDigits(postCode) : "—"}
      </div>
      <div className="min-w-0 px-2 text-center">
        <span className="inline-flex rounded-full border border-sky-300 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
          {orderStatus}
        </span>
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {orderRecipientName}
      </div>
      <div className="min-w-0 px-2 text-center">
        <Link
          href={`/panel/orders/${orderId}`}
          className="inline-flex items-center justify-center rounded-lg bg-brand px-2.5 py-1.5 text-center text-[11px] font-bold leading-5 text-white transition-colors hover:bg-brand-dark"
        >
          مشاهده جزئیات
        </Link>
      </div>
    </div>
  );
};

export default ListItems;
