import { Pencil, Trash2, Wallet } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type GroupsContainerItemProps = {
  name: string;
  code: string;
  managerName: string;
  managerPhoneNumber: string;
  managerNationalId: string;
  providerNames: string[];
  province: string;
  city: string;
  isActive: boolean;
  isToggling: boolean;
  onToggleStatus: () => void;
  onEdit: () => void;
  onViewCredits: () => void;
  onDelete: () => void;
};

const GroupsContainerItem = ({
  name,
  code,
  managerName,
  managerPhoneNumber,
  managerNationalId,
  providerNames,
  province,
  city,
  isActive,
  isToggling,
  onToggleStatus,
  onEdit,
  onViewCredits,
  onDelete,
}: GroupsContainerItemProps) => {
  return (
    <div className="panel-table-row w-full min-w-max">
      <div className="panel-table-col w-40 overflow-hidden truncate font-medium">
        {toPersianDigits(name || "—")}
      </div>
      <div className="panel-table-col w-24 overflow-hidden truncate">
        {toPersianDigits(code || "—")}
      </div>
      <div className="panel-table-col w-40 overflow-hidden truncate">
        {toPersianDigits(managerName || "—")}
      </div>
      <div className="panel-table-col w-32">
        {toPersianDigits(managerPhoneNumber || "—")}
      </div>
      <div className="panel-table-col w-32">
        {toPersianDigits(managerNationalId || "—")}
      </div>
      <div className="panel-table-col w-36">
        <span className="line-clamp-2 whitespace-normal leading-6">
          {toPersianDigits(
            providerNames.length > 0 ? providerNames.join("، ") : "—",
          )}
        </span>
      </div>
      <div className="panel-table-col w-32 overflow-hidden truncate">
        {toPersianDigits(province || "—")}
      </div>
      <div className="panel-table-col w-28 overflow-hidden truncate">
        {toPersianDigits(city || "—")}
      </div>
      <div className="panel-table-col w-32">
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
      <div className="panel-table-col-flex-sm min-w-80">
        <div className="inline-flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={onViewCredits}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand/15"
          >
            <Wallet className="size-3.5" aria-hidden strokeWidth={1.8} />
            مشاهده و تخصیص اعتبار
          </button>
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

export default GroupsContainerItem;
