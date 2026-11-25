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
    <div className="panel-table-row">
      <div className="panel-table-col w-32 font-bold">{orderId}</div>
      <div className="panel-table-col w-32">{toPersianDigits(orderDate)}</div>
      <div className="panel-table-col w-32">{toPersianDigits(orderQuantity)}</div>
      <div className="panel-table-col w-32">{orderUnit}</div>
      <div className="panel-table-col w-32">
        {toPersianDigits(orderItemQuantity)}
      </div>
      <div className="panel-table-col w-32">{formattedAmount} تومان</div>
      <div className="panel-table-col flex w-32 justify-center">
        <span className="inline-flex rounded-full border border-sky-300 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
          {orderStatus}
        </span>
      </div>
      <div className="panel-table-col w-32">{orderRecipientName}</div>
    </div>
  );
};

export default ListItems;
