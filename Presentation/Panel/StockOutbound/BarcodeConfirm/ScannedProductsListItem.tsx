import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import DeleteScannedProductButton from "@/Presentation/Panel/StockOutbound/BarcodeConfirm/DeleteScannedProductButton";

export type ScannedProductsListItemProps = {
  stockOutboundItemId: number;
  rowIndex: number;
  productName: string;
  productCode: string;
  providerName: string;
  storageLocation: string;
  scannedCount: number;
};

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
    <div className="panel-table-row">
      <div className="panel-table-col w-16">{toPersianDigits(rowIndex)}</div>
      <div className="panel-table-col w-44 font-medium">{productName}</div>
      <div className="panel-table-col w-28">
        <span className="inline-flex rounded-md bg-surface px-2 py-0.5 text-xs">
          {productCode}
        </span>
      </div>
      <div className="panel-table-col w-32">{providerName}</div>
      <div className="panel-table-col w-40">{storageLocation}</div>
      <div className="panel-table-col w-28">{toPersianDigits(scannedCount)}</div>
      <div className="panel-table-col w-24">
        <DeleteScannedProductButton
          stockOutboundItemId={stockOutboundItemId}
        />
      </div>
    </div>
  );
};

export default ScannedProductsListItem;
