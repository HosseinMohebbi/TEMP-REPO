import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type InventoryTableItemProps = {
  id: number;
  colorName: string;
  sizeName: string;
  quantity: number;
  unit?: string;
};

const formatCount = (value: number) =>
  toPersianDigits(value.toLocaleString("en-US"));

const InventoryTableItem = ({
  colorName,
  sizeName,
  quantity,
}: InventoryTableItemProps) => {
  const color = colorName.trim() || "—";
  const size = sizeName.trim() || "—";

  return (
    <div className="panel-table-row w-full">
      <div className="panel-table-col-flex-sm min-w-0 truncate !text-start font-medium">
        {toPersianDigits(color)}
      </div>
      <div className="panel-table-col w-14">{toPersianDigits(size)}</div>
      <div className="panel-table-col w-16 font-semibold text-brand">
        {formatCount(quantity)}
      </div>
      <div className="panel-table-col w-8 px-1" aria-hidden />
    </div>
  );
};

export default InventoryTableItem;
