import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type ProductListItemProps = {
  productName: string;
  productCode: string;
  providerName: string;
  requestCount: number;
  unit: string;
  colorName: string;
  size: string;
  technicalDetails: string;
};

const ProductListItem = ({
  productName,
  productCode,
  providerName,
  requestCount,
  unit,
  colorName,
  size,
  technicalDetails,
}: ProductListItemProps) => {
  return (
    <div className="panel-table-row w-full">
      <div className="panel-table-col-flex-sm min-w-44 !text-start font-medium">
        {productName || "—"}
      </div>
      <div className="panel-table-col w-28">
        <span className="inline-flex rounded-md bg-surface px-2 py-0.5 text-xs">
          {productCode || "—"}
        </span>
      </div>
      <div className="panel-table-col-flex-sm min-w-32">{providerName || "—"}</div>
      <div className="panel-table-col w-28">{toPersianDigits(requestCount)}</div>
      <div className="panel-table-col w-24">{unit || "—"}</div>
      <div className="panel-table-col w-24">{colorName || "—"}</div>
      <div className="panel-table-col w-24">{size || "—"}</div>
      <div className="panel-table-col-flex-sm min-w-48">
        {technicalDetails || "—"}
      </div>
    </div>
  );
};

export default ProductListItem;
