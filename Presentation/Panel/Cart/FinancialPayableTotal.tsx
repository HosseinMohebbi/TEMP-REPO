"use client";

import { formatMoneyFa } from "@/Domain/Contents/ProductContent";

export type FinancialPayableTotalProps = {
  amount: number;
};

const FinancialPayableTotal = ({ amount }: FinancialPayableTotalProps) => {
  return (
    <div className="mt-1 border-t border-white/35 pt-4">
      <p className="text-sm font-bold leading-6 text-white">
        مجموع مبلغ پرداختی توسط درخواست کننده
      </p>
      <p className="mt-2 leading-none">
        <span className="text-lg font-bold text-[#e2b06f] sm:text-xl">
          {formatMoneyFa(amount)}
        </span>{" "}
        <span className="text-sm text-white/80">تومان</span>
      </p>
    </div>
  );
};

export default FinancialPayableTotal;
