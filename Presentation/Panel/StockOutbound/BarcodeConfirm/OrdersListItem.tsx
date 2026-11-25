import { getOrderScanStatusLabel } from "@/Application/Domain/Enums/OrderScanStatus";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OrdersListItemProps = {
  rowIndex: number;
  productName: string;
  productCode: string;
  providerName: string;
  colorName: string;
  sizeName: string;
  requiredCount: number;
  scannedCount: number;
  remainingCount: number;
  isScanned: boolean;
};

const COL = "shrink-0 px-2 text-center whitespace-nowrap";

const OrdersListItem = ({
  rowIndex,
  productName,
  productCode,
  providerName,
  colorName,
  sizeName,
  requiredCount,
  scannedCount,
  remainingCount,
  isScanned,
}: OrdersListItemProps) => {
  return (
    <div className="flex items-center border-b border-border bg-white py-3 text-sm text-foreground">
      <div className={`${COL} w-16`}>{toPersianDigits(rowIndex)}</div>
      <div className={`${COL} w-44 font-medium`}>{productName}</div>
      <div className={`${COL} w-28`}>
        <span className="inline-flex rounded-md bg-surface px-2 py-0.5 text-xs">
          {productCode}
        </span>
      </div>
      <div className={`${COL} w-32`}>{providerName}</div>
      <div className={`${COL} w-24`}>{colorName || "—"}</div>
      <div className={`${COL} w-24`}>{sizeName || "—"}</div>
      <div className={`${COL} w-28`}>{toPersianDigits(requiredCount)}</div>
      <div className={`${COL} w-28`}>{toPersianDigits(scannedCount)}</div>
      <div className={`${COL} w-24`}>{toPersianDigits(remainingCount)}</div>
      <div className={`${COL} w-24`}>
        <span
          className={
            isScanned
              ? "inline-flex shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
              : "inline-flex shrink-0 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700"
          }
        >
          {getOrderScanStatusLabel(isScanned)}
        </span>
      </div>
    </div>
  );
};

export default OrdersListItem;
