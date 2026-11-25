"use client";

import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OptionChipProps = {
  label: string;
  count?: number;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

const OptionChip = ({
  label,
  count,
  selected = false,
  onClick,
  className = "",
}: OptionChipProps) => {
  const hasCount = Number.isFinite(count) && (count as number) >= 0;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border px-3 py-2 text-sm font-medium transition-colors ${
        selected
          ? "border-brand bg-brand text-white"
          : "border-border bg-white text-foreground hover:border-brand hover:text-brand"
      } ${className}`}
    >
      <span>{toPersianDigits(label)}</span>
      {hasCount ? (
        <span
          className={`ms-2 text-xs ${selected ? "text-white/85" : "text-muted"}`}
        >
          ({toPersianDigits(`موجودی: ${count}`)})
        </span>
      ) : null}
    </button>
  );
};

export default OptionChip;
