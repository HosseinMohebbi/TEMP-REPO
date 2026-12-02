"use client";

import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import UserItem from "./UserItem";

type UserContainterProps = {
  users: GetAllUsersItemServiceOutputDTO[];
  selectedIds: number[];
  disabled?: boolean;
  isLoading?: boolean;
  error?: string | null;
  page: number;
  totalPages: number;
  onSelect: (user: GetAllUsersItemServiceOutputDTO) => void;
  onPageChange: (page: number) => void;
};

export default function UserContainter({
  users,
  selectedIds,
  disabled = false,
  isLoading = false,
  error = null,
  page,
  totalPages,
  onSelect,
  onPageChange,
}: UserContainterProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="max-h-56 space-y-2 overflow-y-auto rounded-lg border border-border bg-surface/40 p-2">
        {isLoading ? (
          <p className="px-2 py-4 text-center text-sm text-muted">
            در حال بارگذاری کاربران...
          </p>
        ) : error ? (
          <p className="px-2 py-4 text-center text-sm text-red-600">{error}</p>
        ) : users.length === 0 ? (
          <p className="px-2 py-4 text-center text-sm text-muted">
            کاربری یافت نشد. فیلترها را تنظیم و جستجو کنید.
          </p>
        ) : (
          users.map((user) => (
            <UserItem
              key={user.Id}
              user={user}
              selected={selectedIds.includes(user.Id)}
              disabled={disabled}
              onSelect={onSelect}
            />
          ))
        )}
      </div>

      {totalPages > 1 ? (
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={disabled || isLoading || page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            قبلی
          </button>
          <span className="text-xs text-muted">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </span>
          <button
            type="button"
            disabled={disabled || isLoading || page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            بعدی
          </button>
        </div>
      ) : null}
    </div>
  );
}
