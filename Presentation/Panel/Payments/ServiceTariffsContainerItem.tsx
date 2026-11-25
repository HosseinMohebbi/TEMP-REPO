import { Pencil } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type ServiceTariffsContainerItemProps = {
  rowNumber: number;
  name: string;
  currentCost: number | null;
  onViewHistory: () => void;
  onEdit: () => void;
};

const COL = "px-2 text-center whitespace-nowrap";
const FLEX_COL = `${COL} min-w-40 flex-1`;
const FIXED_COL = `${COL} shrink-0`;

const ServiceTariffsContainerItem = ({
  rowNumber,
  name,
  currentCost,
  onViewHistory,
  onEdit,
}: ServiceTariffsContainerItemProps) => {
  return (
    <div className="flex w-full items-center border-b border-border bg-white py-3 text-sm text-foreground">
      <div className={`${FIXED_COL} w-16`}>{toPersianDigits(rowNumber)}</div>
      <div className={`${FLEX_COL} font-medium`}>
        {toPersianDigits(name || "—")}
      </div>
      <div className={`${FLEX_COL} min-w-48`}>
        {currentCost != null
          ? `${toPersianDigits(currentCost)} تومان`
          : "—"}
      </div>
      <div className={`${FIXED_COL} w-40`}>
        <button
          type="button"
          onClick={onViewHistory}
          className="inline-flex cursor-pointer items-center rounded-lg border border-foreground/20 bg-white px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface"
        >
          مشاهده سوابق
        </button>
      </div>
      <div className={`${FLEX_COL} min-w-40`}>
        <div className="inline-flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100"
            aria-label={`ثبت هزینه جدید برای ${name}`}
          >
            <Pencil className="size-3.5" aria-hidden strokeWidth={1.8} />
            ویرایش
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceTariffsContainerItem;
