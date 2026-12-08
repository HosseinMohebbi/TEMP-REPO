import { formatMoneyFa } from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type WithdrawHistoryItemProps = {
  index: number;
  orderId: number;
  productName: string;
  price: number;
  paidFromWallet: number;
  createrUserFullName: string;
};

const WithdrawHistoryItem = ({
  index,
  orderId,
  productName,
  price,
  paidFromWallet,
  createrUserFullName,
}: WithdrawHistoryItemProps) => {
  return (
    <div className="panel-table-row w-full">
      <div className="panel-table-col w-16">{toPersianDigits(index)}</div>
      <div className="panel-table-col w-28">{toPersianDigits(orderId)}</div>
      <div className="panel-table-col-flex-sm min-w-40 !text-start">
        {toPersianDigits(productName || "—")}
      </div>
      <div className="panel-table-col-flex-sm min-w-36">
        {formatMoneyFa(price)} تومان
      </div>
      <div className="panel-table-col-flex-sm min-w-40">
        {formatMoneyFa(paidFromWallet)} تومان
      </div>
      <div className="panel-table-col-flex-sm min-w-40">
        {toPersianDigits(createrUserFullName || "—")}
      </div>
    </div>
  );
};

export default WithdrawHistoryItem;
