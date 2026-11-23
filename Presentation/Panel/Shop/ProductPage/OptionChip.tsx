"use client";

import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OptionChipProps = {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

const OptionChip = ({
  label,
  selected = false,
  onClick,
  className = "",
}: OptionChipProps) => {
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
      {toPersianDigits(label)}
    </button>
  );
};

export default OptionChip;
