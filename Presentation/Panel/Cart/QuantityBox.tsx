"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type QuantityBoxProps = {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  increaseDisabled?: boolean;
  disabled?: boolean;
  className?: string;
};

const QuantityBox = ({
  quantity,
  onIncrease,
  onDecrease,
  increaseDisabled = false,
  disabled = false,
  className = "",
}: QuantityBoxProps) => {
  const safeQuantity =
    Number.isFinite(quantity) && quantity > 0 ? Math.floor(quantity) : 1;
  const showTrash = safeQuantity <= 1;

  return (
    <div
      dir="ltr"
      className={`inline-flex h-11 items-stretch overflow-hidden rounded-2xl border border-border bg-white text-foreground ${className}`}
    >
      <button
        type="button"
        aria-label={showTrash ? "حذف از سبد" : "کاهش تعداد"}
        disabled={disabled}
        onClick={onDecrease}
        className="flex w-11 items-center justify-center transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
      >
        {showTrash ? (
          <Trash2 className="size-4" strokeWidth={1.8} aria-hidden />
        ) : (
          <Minus className="size-4" strokeWidth={1.8} aria-hidden />
        )}
      </button>

      <span className="flex min-w-11 items-center justify-center border-x border-border px-3 text-sm font-bold">
        {toPersianDigits(String(safeQuantity))}
      </span>

      <button
        type="button"
        aria-label="افزایش تعداد"
        disabled={disabled || increaseDisabled}
        onClick={onIncrease}
        className="flex w-11 items-center justify-center transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus className="size-4" strokeWidth={1.8} aria-hidden />
      </button>
    </div>
  );
};

export default QuantityBox;
