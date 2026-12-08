"use client";

import { useState } from "react";
import InventoryTableHeader from "@/Presentation/Panel/AdminStock/Product/InventoryTableHeader";
import InventoryTableItem, {
  type InventoryTableItemProps,
} from "@/Presentation/Panel/AdminStock/Product/InventoryTableItem";

export type InventoryTableProps = {
  items: InventoryTableItemProps[];
  emptyMessage?: string;
};

const InventoryTable = ({
  items,
  emptyMessage = "موجودی تفکیکی برای این کالا ثبت نشده است.",
}: InventoryTableProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="w-full cursor-pointer text-start"
        aria-expanded={isOpen}
      >
        <InventoryTableHeader isOpen={isOpen} />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          {items.length > 0 ? (
            items.map((item, index) => (
              <InventoryTableItem
                key={`${item.id}-${item.colorName}-${item.sizeName}-${index}`}
                {...item}
              />
            ))
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">
              {emptyMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default InventoryTable;
