import { KeyRound, Pencil, Trash2 } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type UsersContainerItemProps = {
  firstName: string;
  lastName: string;
  nationalId: string;
  phoneNumber: string;
  userName: string;
  isActive: boolean;
  isToggling: boolean;
  onToggleStatus: () => void;
  onEdit: () => void;
  onChangePassword: () => void;
};

const COL = "px-2 text-center whitespace-nowrap";
const FLEX_COL = `${COL} min-w-40 flex-1`;
const FIXED_COL = `${COL} shrink-0`;

const UsersContainerItem = ({
  firstName,
  lastName,
  nationalId,
  phoneNumber,
  userName,
  isActive,
  isToggling,
  onToggleStatus,
  onEdit,
  onChangePassword,
}: UsersContainerItemProps) => {
  return (
    <div className="flex w-full items-center border-b border-border bg-white py-3 text-sm text-foreground">
      <div className={`${FLEX_COL} font-medium`}>
        {toPersianDigits(firstName)}
      </div>
      <div className={FLEX_COL}>{toPersianDigits(lastName)}</div>
      <div className={`${FIXED_COL} w-36`}>{toPersianDigits(nationalId)}</div>
      <div className={`${FIXED_COL} w-36`}>{toPersianDigits(phoneNumber)}</div>
      <div className={FLEX_COL}>{toPersianDigits(userName)}</div>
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
      <div className={`${FLEX_COL} min-w-64`}>
        <div className="inline-flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={onChangePassword}
            title="تغییر رمز عبور"
            aria-label="تغییر رمز عبور"
            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-amber-50 p-2 text-amber-700 transition-colors hover:bg-amber-100"
          >
            <KeyRound className="size-3.5" aria-hidden strokeWidth={1.8} />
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

export default UsersContainerItem;
