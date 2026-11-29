import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type ProductListItemProps = {
  rowIndex: number;
  productName: string;
  productCode: string;
  count: number;
  unit: string;
  receivedTotal: number;
  warehouseName: string;
  storagePosition: string;
};

const displayValue = (value: string) => {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : "—";
};

const ProductListItem = ({
  rowIndex,
  productName,
  productCode,
  count,
  unit,
  receivedTotal,
  warehouseName,
  storagePosition,
}: ProductListItemProps) => {
  return (
    <div className="panel-table-row">
      <div className="panel-table-col w-16 font-medium">
        {toPersianDigits(rowIndex)}
      </div>
      <div className="panel-table-col w-44 text-start font-medium">
        {displayValue(productName)}
      </div>
      <div className="panel-table-col w-28">
        <span className="inline-flex rounded-md bg-surface px-2 py-0.5 text-xs">
          {displayValue(productCode)}
        </span>
      </div>
      <div className="panel-table-col w-20">{toPersianDigits(count)}</div>
      <div className="panel-table-col w-20">{displayValue(unit)}</div>
      <div className="panel-table-col w-36">
        {toPersianDigits(receivedTotal)}
      </div>
      <div className="panel-table-col w-32">{displayValue(warehouseName)}</div>
      <div className="panel-table-col w-28">{displayValue(storagePosition)}</div>
    </div>
  );
};

export default ProductListItem;
