"use client";

import type { GetNeedyPeopleItemServiceOutputDTO } from "@/Application/NeedyPeople/Services/GetNeedyPeopleService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { NeedyPeopleListTableHeader } from "./NeedyPeopleListTableHeader";
import { NeedyPeopleListTableItem } from "./NeedyPeopleListTableItem";

type NeedyPeopleListSectionProps = {
  items: GetNeedyPeopleItemServiceOutputDTO[];
  isLoading?: boolean;
  error?: string | null;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onEdit: (person: GetNeedyPeopleItemServiceOutputDTO) => void;
  onDelete: (person: GetNeedyPeopleItemServiceOutputDTO) => void;
};

export const NeedyPeopleListSection = ({
  items,
  isLoading = false,
  error = null,
  page,
  totalPages,
  onPageChange,
  onEdit,
  onDelete,
}: NeedyPeopleListSectionProps) => {
  return (
    <div className="space-y-3">
      <div className="max-h-80 overflow-auto rounded-xl border border-border">
        <div className="min-w-max">
          <NeedyPeopleListTableHeader />

          {isLoading ? (
            <p className="px-4 py-8 text-center text-sm text-muted">
              در حال بارگذاری دریافت‌کنندگان...
            </p>
          ) : error ? (
            <p className="px-4 py-8 text-center text-sm text-red-700">{error}</p>
          ) : items.length > 0 ? (
            items.map((person) => (
              <NeedyPeopleListTableItem
                key={person.NeedyPersonId}
                person={person}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">
              فردی با این مشخصات یافت نشد.
            </p>
          )}
        </div>
      </div>

      {totalPages > 1 ? (
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={page <= 1 || isLoading}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
          >
            قبلی
          </button>
          <span className="text-xs text-muted">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </span>
          <button
            type="button"
            disabled={page >= totalPages || isLoading}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
          >
            بعدی
          </button>
        </div>
      ) : null}
    </div>
  );
};
