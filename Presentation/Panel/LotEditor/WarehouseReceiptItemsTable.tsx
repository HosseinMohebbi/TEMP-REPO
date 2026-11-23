"use client";

import { Trash2 } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { WarehouseReceiptItem } from "./warehouseReceiptTypes";

type WarehouseReceiptItemsTableProps = {
  items: WarehouseReceiptItem[];
  onRemove: (id: string) => void;
};

export function WarehouseReceiptItemsTable({
  items,
  onRemove,
}: WarehouseReceiptItemsTableProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <div className="-mx-px overflow-x-auto">
        <table className="min-w-[72rem] w-full text-sm">
          <thead className="bg-surface text-foreground">
            <tr className="border-b border-border">
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                نام کالا
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                کد کالا
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                نام انبار
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                موقعیت انبارش
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                تعداد
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                واحد
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                رنگ
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                سایز
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                تعداد قلم دریافتی
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                سقف تعداد در هر سفارش
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                توضیحات
              </th>
              <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={12}
                  className="px-4 py-12 text-center text-muted"
                >
                  هنوز کالایی به این رسید اضافه نشده است.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr
                  key={item.Id}
                  className="border-b border-border last:border-b-0"
                >
                  <td className="px-3 py-3 text-foreground sm:px-4">
                    {toPersianDigits(item.ProductName)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                    {toPersianDigits(item.ProductCode)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                    {toPersianDigits(item.StockName)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                    {toPersianDigits(item.StoragePosition)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                    {toPersianDigits(item.Quantity)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                    {item.UnitName}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                    {toPersianDigits(item.ColorName)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                    {toPersianDigits(item.SizeUnitName)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                    {toPersianDigits(item.ReceivedItemCount)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                    {item.MaxPerOrder
                      ? toPersianDigits(item.MaxPerOrder)
                      : "—"}
                  </td>
                  <td className="max-w-48 px-3 py-3 text-foreground sm:px-4">
                    <span className="line-clamp-2">
                      {item.Description
                        ? toPersianDigits(item.Description)
                        : "—"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                    <button
                      type="button"
                      onClick={() => onRemove(item.Id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
                    >
                      <Trash2
                        className="size-3.5"
                        aria-hidden
                        strokeWidth={1.8}
                      />
                      حذف
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
