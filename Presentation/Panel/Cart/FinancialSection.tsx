"use client";

import { Check } from "lucide-react";
import BackToShopButton from "@/Presentation/Panel/Cart/BackToShopButton";
import FinancialDetails from "@/Presentation/Panel/Cart/FinancialDetails";

export type FinancialSectionProps = {
  orderTotal: number;
  walletTotal: number;
  requesterTotal: number;
  serviceTotal: number;
  payableTotal: number;
  confirmDisabled?: boolean;
  onConfirm?: () => void;
  className?: string;
};

const FinancialSection = ({
  orderTotal,
  walletTotal,
  requesterTotal,
  serviceTotal,
  payableTotal,
  confirmDisabled = false,
  onConfirm,
  className = "",
}: FinancialSectionProps) => {
  return (
    <aside className={`space-y-3 ${className}`}>
      <FinancialDetails
        orderTotal={orderTotal}
        walletTotal={walletTotal}
        requesterTotal={requesterTotal}
        serviceTotal={serviceTotal}
        payableTotal={payableTotal}
      />

      <div className="flex flex-col gap-2">
        <button
          type="button"
          disabled={confirmDisabled}
          onClick={onConfirm}
          className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Check className="size-4 shrink-0" strokeWidth={2.2} aria-hidden />
          <span>نهایی کردن سفارش</span>
        </button>
        <BackToShopButton />
      </div>
    </aside>
  );
};

export default FinancialSection;
