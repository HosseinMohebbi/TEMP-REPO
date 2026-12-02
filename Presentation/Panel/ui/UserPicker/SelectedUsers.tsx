"use client";

import { X } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";

type SelectedUsersProps = {
  users: GetAllUsersItemServiceOutputDTO[];
  disabled?: boolean;
  onRemove: (userId: number) => void;
};

export default function SelectedUsers({
  users,
  disabled = false,
  onRemove,
}: SelectedUsersProps) {
  if (users.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border px-3 py-2.5 text-sm text-muted">
        هنوز کاربری انتخاب نشده است.
      </p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {users.map((user) => {
        const fullName = `${user.FirstName} ${user.LastName}`.trim();

        return (
          <li
            key={user.Id}
            className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-brand/30 bg-brand-soft px-2.5 py-1 text-xs text-brand"
          >
            <span className="min-w-0 truncate">
              {toPersianDigits(fullName || user.UserName)}
            </span>
            <button
              type="button"
              disabled={disabled}
              aria-label="حذف کاربر"
              onClick={() => onRemove(user.Id)}
              className="inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full text-brand transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <X className="size-3" aria-hidden strokeWidth={2.5} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
