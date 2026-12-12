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
      <span className="min-w-0 flex-1 text-sm font-medium leading-6 text-white">
        {label}
      </span>
      <span className="shrink-0 whitespace-nowrap pt-0.5 text-sm text-white/70">
        {formatMoneyFa(amount)} تومان
      </span>
    </div>
  );
};

export default FinancialDetailRow;
