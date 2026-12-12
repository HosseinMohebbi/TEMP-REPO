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
  onDelete: () => void;
};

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
  onDelete,
}: UsersContainerItemProps) => {
  const fullName = `${firstName} ${lastName}`.trim();

  return (
    <>
    <article className="space-y-3 border-b border-border p-3 last:border-b-0 lg:hidden">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 text-start">
          <p className="truncate font-medium text-foreground">
            {toPersianDigits(fullName)}
          </p>
          <p className="truncate text-sm text-muted">
            {toPersianDigits(userName)}
          </p>
        </div>
        <label className="inline-flex shrink-0 cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            role="switch"
            checked={isActive}
            disabled={isToggling}
            onChange={onToggleStatus}
            className="peer sr-only"
          />
          <span
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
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
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="min-w-0 text-start">
          <dt className="text-xs text-muted">کد ملی</dt>
          <dd className="mt-0.5 truncate text-foreground">
            {toPersianDigits(nationalId)}
          </dd>
        </div>
        <div className="min-w-0 text-start">
          <dt className="text-xs text-muted">شماره تماس</dt>
          <dd className="mt-0.5 truncate text-foreground">
            {toPersianDigits(phoneNumber)}
          </dd>
        </div>
      </dl>
      <div className="flex flex-wrap items-center gap-2">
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
          onClick={onDelete}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
        >
          <Trash2 className="size-3.5" aria-hidden strokeWidth={1.8} />
          حذف
        </button>
      </div>
    </article>
    <div className="hidden w-full grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.95fr)_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1.45fr)] items-center border-b border-border bg-white py-3 text-sm text-foreground lg:grid">
      <div className="min-w-0 break-words px-2 text-center font-medium">
        {toPersianDigits(firstName)}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(lastName)}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(nationalId)}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(phoneNumber)}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(userName)}
      </div>
      <div className="min-w-0 px-2 text-center">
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
      <div className="min-w-0 px-2 text-center">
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
            onClick={onDelete}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
          >
            <Trash2 className="size-3.5" aria-hidden strokeWidth={1.8} />
            حذف
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default UsersContainerItem;
