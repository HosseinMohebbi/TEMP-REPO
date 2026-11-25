import { Pencil, Trash2 } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type GroupsContainerItemProps = {
  name: string;
  code: string;
  managerName: string;
  managerPhoneNumber: string;
  managerNationalId: string;
  providerNames: string[];
  isActive: boolean;
  isToggling: boolean;
  onToggleStatus: () => void;
  onEdit: () => void;
};

const COL = "px-2 text-center whitespace-nowrap";
const FLEX_COL = `${COL} min-w-36 flex-1`;
const FIXED_COL = `${COL} shrink-0`;

const GroupsContainerItem = ({
  name,
  code,
  managerName,
  managerPhoneNumber,
  managerNationalId,
  providerNames,
  isActive,
  isToggling,
  onToggleStatus,
  onEdit,
}: GroupsContainerItemProps) => {
  return (
    <div className="flex w-full items-center border-b border-border bg-white py-3 text-sm text-foreground">
      <div className={`${FLEX_COL} font-medium`}>
        {toPersianDigits(name || "—")}
      </div>
      <div className={`${FIXED_COL} w-32`}>
        {toPersianDigits(code || "—")}
      </div>
      <div className={FLEX_COL}>{toPersianDigits(managerName || "—")}</div>
      <div className={`${FIXED_COL} w-36`}>
        {toPersianDigits(managerPhoneNumber || "—")}
      </div>
      <div className={`${FIXED_COL} w-36`}>
        {toPersianDigits(managerNationalId || "—")}
      </div>
      <div className={`${FLEX_COL} min-w-44`}>
        <span className="line-clamp-2 whitespace-normal leading-6">
          {toPersianDigits(
            providerNames.length > 0 ? providerNames.join("، ") : "—",
          )}
        </span>
      </div>
      <div className={`${FIXED_COL} w-36`}>
        <label className="inline-flex cursor-pointer items-center justify-center gap-2">
          <input
            type="checkbox"
            role="switch"
            checked={isActive}
            disabled={isToggling}
            onChange={onToggleStatus}
            className="peer sr-only"
          />
          <span
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
              isActive ? "bg-brand" : "bg-border"
            }`}
          >
            <span
              className={`absolute top-1 size-4 rounded-full bg-white transition-all ${
                isActive ? "start-6" : "start-1"
              }`}
            />
          </span>
          <span className="text-xs text-muted">
            {isActive ? "فعال" : "غیرفعال"}
          </span>
        </label>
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
            disabled
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 opacity-50"
          >
            <Trash2 className="size-3.5" aria-hidden strokeWidth={1.8} />
            حذف
          </button>
        </div>
      </div>
    </div>
  );
};

export default GroupsContainerItem;
