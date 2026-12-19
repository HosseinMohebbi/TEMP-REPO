"use client";

import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import DeletButtonForTable from "@/Presentation/Panel/ui/DeletButtonForTable";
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
        <table className="min-w-[56rem] w-full text-xs">
          <thead className="bg-surface text-foreground">
            <tr className="border-b border-border">
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                نام کالا
              </th>
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                کد کالا
              </th>
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                نام انبار
              </th>
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                موقعیت انبارش
              </th>
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                تعداد
              </th>
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                رنگ
              </th>
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                سایز
              </th>
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                واحد
              </th>
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                سقف تعداد در هر سفارش
              </th>
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                توضیحات
              </th>
              <th className="whitespace-nowrap px-2 py-2 text-start font-bold sm:px-3">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={11} className="px-4 py-12 text-center text-muted">
                  هنوز کالایی به این رسید اضافه نشده است.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr
                  key={item.Id}
                  className="border-b border-border last:border-b-0"
                >
                  <td className="px-2 py-2 text-foreground sm:px-3">
                    {toPersianDigits(item.ProductName)}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                    {toPersianDigits(item.ProductCode)}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                    {toPersianDigits(item.StockName)}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                    {toPersianDigits(item.StoragePosition)}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                    {toPersianDigits(item.Quantity)}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                    {toPersianDigits(item.ColorName)}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                    {toPersianDigits(item.SizeUnitName)}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                    {toPersianDigits(item.ProductUnitName)}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-foreground sm:px-3">
                    {item.MaxPerOrder ? toPersianDigits(item.MaxPerOrder) : "—"}
                  </td>
                  <td className="max-w-48 px-2 py-2 text-foreground sm:px-3">
                    <span className="line-clamp-2">
                      {item.Description
                        ? toPersianDigits(item.Description)
                        : "—"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 sm:px-3">
                    <DeletButtonForTable onClick={() => onRemove(item.Id)} />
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
