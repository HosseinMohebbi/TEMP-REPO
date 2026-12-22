"use client";

import { useState } from "react";
import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";
import {
  ORDER_STATUS_FILTER_OPTIONS,
  orderStatusToQueryValue,
} from "@/Application/Orders/orderStatus";
import { PersianDateInput } from "@/Presentation/components/PersianDateInput";

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand";

type TopBarProps = {
  searchQuery?: string;
  status?: OrderStatus | "";
  fromDate?: string;
  toDate?: string;
  pageCount?: number;
};

const TopBar = ({
  searchQuery = "",
  status = "",
  fromDate = "",
  toDate = "",
  pageCount = 10,
}: TopBarProps) => {
  const statusValue = status === "" ? "" : orderStatusToQueryValue(status);
  const [fromDateValue, setFromDateValue] = useState(fromDate);
  const [toDateValue, setToDateValue] = useState(toDate);

  return (
    <form
      method="get"
      key={`${searchQuery}-${statusValue}-${fromDate}-${toDate}-${pageCount}`}
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[1.2fr_1fr_1fr_1fr_auto]"
    >
      <input type="hidden" name="page" value="1" />
      <input type="hidden" name="pageCount" value={String(pageCount)} />
      <input type="hidden" name="fromDate" value={fromDateValue} />
      <input type="hidden" name="toDate" value={toDateValue} />

      <label className="block text-sm font-medium text-foreground">
        جستجو
        <input
          type="text"
          name="searchQuery"
          defaultValue={searchQuery}
          placeholder="جستجو در سفارش‌ها"
          className={fieldClassName}
        />
      </label>

      <label className="block text-sm font-medium text-foreground">
        وضعیت
        <select
          name="status"
          defaultValue={statusValue}
          className={`${fieldClassName} appearance-none bg-[length:1rem] bg-[left_0.85rem_center] bg-no-repeat pe-3.5 ps-10`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
          }}
        >
          <option value="">همه</option>
          {ORDER_STATUS_FILTER_OPTIONS.map((option) => (
            <option
              key={option.value}
              value={orderStatusToQueryValue(option.value)}
            >
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <div className="block text-sm font-medium text-foreground">
        از تاریخ
        <div className="mt-1.5">
          <PersianDateInput
            value={fromDateValue}
            onChange={setFromDateValue}
            placeholder="از تاریخ"
            className={fieldClassName.replace("mt-1.5 ", "")}
          />
        </div>
      </div>

      <div className="block text-sm font-medium text-foreground">
        تا تاریخ
        <div className="mt-1.5">
          <PersianDateInput
            value={toDateValue}
            onChange={setToDateValue}
            placeholder="تا تاریخ"
            className={fieldClassName.replace("mt-1.5 ", "")}
          />
        </div>
      </div>

      <div className="flex items-end">
        <button
          type="submit"
          className="inline-flex h-[42px] w-full items-center justify-center rounded-xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark sm:w-auto"
        >
          اعمال فیلتر
        </button>
      </div>
    </form>
  );
};

export default TopBar;
