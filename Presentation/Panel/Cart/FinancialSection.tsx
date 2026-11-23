"use client";

import BackToShopButton from "@/Presentation/Panel/Cart/BackToShopButton";
import CreateOrderButton from "@/Presentation/Panel/Cart/CreateOrderButton";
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

      <div className="flex flex-col gap-2 sm:flex-row">
        <CreateOrderButton
          disabled={confirmDisabled}
          onClick={onConfirm}
        />
        <BackToShopButton />
      </div>
    </aside>
  );
};

export default FinancialSection;
