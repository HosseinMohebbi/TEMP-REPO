"use client";

import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";

type UserItemProps = {
  user: GetAllUsersItemServiceOutputDTO;
  selected: boolean;
  disabled?: boolean;
  onSelect: (user: GetAllUsersItemServiceOutputDTO) => void;
};

export default function UserItem({
  user,
  selected,
  disabled = false,
  onSelect,
}: UserItemProps) {
  const fullName = `${user.FirstName} ${user.LastName}`.trim();

  return (
    <button
      type="button"
      disabled={disabled || selected}
      onClick={() => onSelect(user)}
      className={`flex w-full flex-col gap-1 rounded-lg border px-3 py-2.5 text-start transition-colors ${
        selected
          ? "cursor-default border-brand bg-brand-soft"
          : "cursor-pointer border-border bg-white hover:border-brand hover:bg-brand-soft/60"
      } disabled:cursor-not-allowed disabled:opacity-70`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="min-w-0 truncate text-sm font-medium text-foreground">
          {toPersianDigits(fullName || user.UserName)}
        </p>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] ${
            user.IsActive
              ? "bg-brand-soft text-brand"
              : "bg-surface text-muted"
          }`}
        >
          {user.IsActive ? "فعال" : "غیرفعال"}
        </span>
      </div>
      <p className="truncate text-xs text-muted">
        {toPersianDigits(user.UserName)}
      </p>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
        {user.NationalId ? (
          <span>کد ملی: {toPersianDigits(user.NationalId)}</span>
        ) : null}
        {user.PhoneNumber ? (
          <span>تماس: {toPersianDigits(user.PhoneNumber)}</span>
        ) : null}
      </div>
      {selected ? (
        <span className="text-xs font-medium text-brand">انتخاب شده</span>
      ) : null}
    </button>
  );
}
