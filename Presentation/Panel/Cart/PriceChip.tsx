"use client";

import { formatMoneyFa } from "@/Domain/Contents/ProductContent";

export type PriceChipProps = {
  label: string;
  amount: number;
};

const PriceChip = ({ label, amount }: PriceChipProps) => {
  return (
    <span className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full bg-[#e8f5f0] px-3 py-1.5 text-xs font-bold text-[#1f5c57] sm:text-sm">
      <span>{label}</span>
      <span>
        {formatMoneyFa(amount)} تومان
      </span>
    </span>
  );
};

export default PriceChip;
