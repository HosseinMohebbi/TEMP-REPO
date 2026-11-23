import { type ReactNode } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type StocksContainerItemProps = {
  rowNumber: number;
  name: string;
  address: string;
  storagePositionNames: string[];
  storekeeperNames: string[];
  managerNames: string[];
  hasPositions: boolean;
  hasStorekeeper: boolean;
  hasManager: boolean;
  onEditPositions: () => void;
  onEditStorekeeper: () => void;
  onEditManager: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

const COL = "px-2 text-center";
const FLEX_COL = `${COL} min-w-36 flex-1`;
const FIXED_COL = `${COL} shrink-0`;

function TagList({ items }: { items: string[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap justify-center gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex max-w-full truncate rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700"
        >
          {toPersianDigits(item)}
        </span>
      ))}
    </div>
  );
}

function ColumnActionButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-2 inline-block cursor-pointer text-xs font-medium text-sky-600 underline underline-offset-2 transition-colors hover:text-sky-800"
    >
      {children}
    </button>
  );
}

const StocksContainerItem = ({
  rowNumber,
  name,
  address,
  storagePositionNames,
  storekeeperNames,
  managerNames,
  hasPositions,
  hasStorekeeper,
  hasManager,
  onEditPositions,
  onEditStorekeeper,
  onEditManager,
  onEdit,
  onDelete,
}: StocksContainerItemProps) => {
  return (
    <div className="flex w-full items-start border-b border-border bg-white py-3 text-sm text-foreground">
      <div className={`${FIXED_COL} w-16 whitespace-nowrap pt-1`}>
        {toPersianDigits(rowNumber)}
      </div>
      <div className={`${FLEX_COL} pt-1 font-medium whitespace-nowrap`}>
        {toPersianDigits(name)}
      </div>
      <div className={`${FLEX_COL} min-w-44 pt-1`}>
        <span className="line-clamp-3 leading-6 whitespace-normal">
          {toPersianDigits(address)}
        </span>
      </div>
      <div className={`${FLEX_COL} min-w-48`}>
        <TagList items={storagePositionNames} />
        <ColumnActionButton onClick={onEditPositions}>
          {hasPositions
            ? "ویرایش موقعیت‌های انبارش"
            : "ثبت موقعیت‌های انبارش"}
        </ColumnActionButton>
      </div>
      <div className={FLEX_COL}>
        <TagList items={storekeeperNames} />
        <ColumnActionButton onClick={onEditStorekeeper}>
          {hasStorekeeper ? "ویرایش انباردار" : "تعریف انباردار"}
        </ColumnActionButton>
      </div>
      <div className={FLEX_COL}>
        <TagList items={managerNames} />
        <ColumnActionButton onClick={onEditManager}>
          {hasManager ? "ویرایش مدیر انبار" : "تعریف مدیر انبار"}
        </ColumnActionButton>
      </div>
      <div className={`${FLEX_COL} min-w-52`}>
        <div className="inline-flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100"
          >
            <Pencil className="size-3.5" aria-hidden strokeWidth={1.8} />
            ویرایش
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
          >
            <Trash2 className="size-3.5" aria-hidden strokeWidth={1.8} />
            حذف
          </button>
        </div>
      </div>
    </div>
  );
};

export default StocksContainerItem;
