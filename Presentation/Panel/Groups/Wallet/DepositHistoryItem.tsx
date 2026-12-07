import { formatMoneyFa } from "@/Domain/Contents/ProductContent";
import { formatIsoDateFa } from "@/Application/utils/date";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type DepositHistoryItemProps = {
  index: number;
  providerName: string;
  amount: number;
  createdAt: string;
  isActive: boolean;
};

const DepositHistoryItem = ({
  index,
  providerName,
  amount,
  createdAt,
  isActive,
}: DepositHistoryItemProps) => {
  return (
    <div className="panel-table-row w-full">
      <div className="panel-table-col w-16">{toPersianDigits(index)}</div>
      <div className="panel-table-col-flex-sm min-w-40">
        {toPersianDigits(providerName || "—")}
      </div>
      <div className="panel-table-col-flex-sm min-w-36">
        {formatMoneyFa(amount)} تومان
      </div>
      <div className="panel-table-col-flex-sm min-w-36">
        {formatIsoDateFa(createdAt)}
      </div>
      <div className="panel-table-col w-28">
        <span
          className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-medium ${
            isActive
              ? "bg-brand-soft text-brand"
              : "bg-surface text-muted"
          }`}
        >
          {isActive ? "فعال" : "غیرفعال"}
        </span>
      </div>
    </div>
  );
};

export default DepositHistoryItem;
