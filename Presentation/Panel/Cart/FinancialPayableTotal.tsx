"use client";

import { formatMoneyFa } from "@/Domain/Contents/ProductContent";

export type FinancialPayableTotalProps = {
  amount: number;
};

const FinancialPayableTotal = ({ amount }: FinancialPayableTotalProps) => {
  return (
    <div className="mt-1 border-t border-white/35 pt-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <p className="min-w-0 text-sm font-bold leading-7 text-white sm:text-base lg:whitespace-nowrap">
          مجموع مبلغ پرداختی توسط درخواست کننده
        </p>
        <p className="shrink-0 whitespace-nowrap text-start sm:text-end">
          <span className="text-2xl font-bold text-[#e2b06f] sm:text-3xl">
            {formatMoneyFa(amount)}
          </span>{" "}
          <span className="text-sm text-white/80 sm:text-base">تومان</span>
        </p>
      </div>
    </div>
  );
};

export default FinancialPayableTotal;
