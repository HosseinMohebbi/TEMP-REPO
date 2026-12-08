import { formatIsoDateFa } from "@/Application/utils/date";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type ReceiptHistoryTableItemProps = {
  id: number;
  receiptCode: string;
  providerName: string;
  receiptCreatedAt: string;
  productColor: string;
  productSizes: string;
  count: number;
  productSizeUnit: string;
};

const formatCount = (value: number) =>
  toPersianDigits(value.toLocaleString("en-US"));

const displayValue = (value: string) => {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : "—";
};

const ReceiptHistoryTableItem = ({
  receiptCode,
  providerName,
  receiptCreatedAt,
  productColor,
  productSizes,
  count,
  productSizeUnit,
}: ReceiptHistoryTableItemProps) => {
  return (
    <div className="panel-table-row w-full gap-1">
      <div
        className="panel-table-col w-[21.6rem] shrink-0 overflow-hidden truncate font-medium"
        title={displayValue(receiptCode)}
      >
        {toPersianDigits(displayValue(receiptCode))}
      </div>
      <div
        className="panel-table-col w-44 shrink-0 overflow-hidden truncate !text-start font-medium"
        title={displayValue(providerName)}
      >
        {toPersianDigits(displayValue(providerName))}
      </div>
      <div className="panel-table-col w-28 shrink-0">
        {formatIsoDateFa(receiptCreatedAt)}
      </div>
      <div className="panel-table-col w-24 shrink-0 overflow-hidden truncate">
        {toPersianDigits(displayValue(productColor))}
      </div>
      <div className="panel-table-col w-20 shrink-0 overflow-hidden truncate">
        {toPersianDigits(displayValue(productSizes))}
      </div>
      <div className="panel-table-col w-20 shrink-0 font-semibold text-brand">
        {formatCount(count)}
      </div>
      <div className="panel-table-col w-20 shrink-0 overflow-hidden truncate">
        {toPersianDigits(displayValue(productSizeUnit))}
      </div>
    </div>
  );
};

export default ReceiptHistoryTableItem;
