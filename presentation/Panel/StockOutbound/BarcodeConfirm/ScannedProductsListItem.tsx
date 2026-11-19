import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import DeleteScannedProductButton from "@/presentation/Panel/StockOutbound/BarcodeConfirm/DeleteScannedProductButton";

export type ScannedProductsListItemProps = {
  stockOutboundItemId: number;
  rowIndex: number;
  productName: string;
  productCode: string;
  providerName: string;
  storageLocation: string;
  scannedCount: number;
};

const COL = "shrink-0 px-2 text-center whitespace-nowrap";

const ScannedProductsListItem = ({
  stockOutboundItemId,
  rowIndex,
  productName,
  productCode,
  providerName,
  storageLocation,
  scannedCount,
}: ScannedProductsListItemProps) => {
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
      <div className={`${COL} w-40`}>{storageLocation}</div>
      <div className={`${COL} w-28`}>{toPersianDigits(scannedCount)}</div>
      <div className={`${COL} w-24`}>
        <DeleteScannedProductButton
          stockOutboundItemId={stockOutboundItemId}
        />
      </div>
    </div>
  );
};

export default ScannedProductsListItem;
