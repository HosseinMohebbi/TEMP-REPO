"use client";

import { formatMoneyFa } from "@/Domain/Contents/ProductContent";

export type FinancialDetailRowProps = {
  label: string;
  amount: number;
  dashed?: boolean;
};

const FinancialDetailRow = ({
  label,
  amount,
  dashed = true,
}: FinancialDetailRowProps) => {
  return (
    <div
      className={`flex items-start justify-between gap-4 py-3.5 ${
        dashed ? "border-b border-dashed border-white/25" : ""
      }`}
    >
      <span className="min-w-0 text-sm font-medium leading-6 text-white sm:text-base">
        {label}
      </span>
      <span className="shrink-0 text-sm text-white/70 sm:text-base">
        {formatMoneyFa(amount)} تومان
      </span>
    </div>
  );
};

export default FinancialDetailRow;
