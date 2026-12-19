"use client";

import { Pencil, Trash2 } from "lucide-react";
import type { GetNeedyPeopleItemServiceOutputDTO } from "@/Application/NeedyPeople/Services/GetNeedyPeopleService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type NeedyPeopleListTableItemProps = {
  person: GetNeedyPeopleItemServiceOutputDTO;
  disabled?: boolean;
  onEdit: (person: GetNeedyPeopleItemServiceOutputDTO) => void;
  onDelete: (person: GetNeedyPeopleItemServiceOutputDTO) => void;
};

const displayValue = (value: string) => {
  const trimmed = value.trim();
  return trimmed ? toPersianDigits(trimmed) : "—";
};

export const NeedyPeopleListTableItem = ({
  person,
  disabled = false,
  onEdit,
  onDelete,
}: NeedyPeopleListTableItemProps) => {
  return (
    <div className="panel-table-row w-full gap-0.5">
      <div className="panel-table-col-flex min-w-24 overflow-hidden truncate !text-start font-medium">
        {person.FirstName || "—"}
      </div>
      <div className="panel-table-col-flex min-w-28 overflow-hidden truncate !text-start">
        {person.LastName || "—"}
      </div>
      <div className="panel-table-col w-28 shrink-0 overflow-hidden truncate">
        {displayValue(person.NationalId)}
      </div>
      <div className="panel-table-col w-16 shrink-0 overflow-hidden truncate">
        {person.GenderName.trim() || "—"}
      </div>
      <div className="panel-table-col w-28 shrink-0 overflow-hidden truncate">
        {displayValue(person.PhoneNumber)}
      </div>
      <div className="panel-table-col w-24 shrink-0 overflow-hidden truncate">
        {person.ProvinceName.trim() || "—"}
      </div>
      <div className="panel-table-col w-24 shrink-0 overflow-hidden truncate">
        {person.CityName.trim() || "—"}
      </div>
      <div className="panel-table-col w-24 shrink-0">
        <div className="inline-flex items-center justify-center gap-1.5">
          <button
            type="button"
            disabled={disabled}
            onClick={() => onEdit(person)}
            aria-label="ویرایش"
            title="ویرایش"
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 transition-colors hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Pencil className="size-3.5" aria-hidden strokeWidth={1.8} />
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onDelete(person)}
            aria-label="حذف"
            title="حذف"
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg bg-red-50 text-red-700 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 className="size-3.5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </div>
  );
};
