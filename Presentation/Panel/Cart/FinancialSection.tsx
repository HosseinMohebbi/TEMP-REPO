"use client";

import type { CreateOrderOutputDTO } from "@/Application/Orders/DTOs/Outputs/CreateOrderOutputDTO";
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
  onOrderSuccess?: (result: CreateOrderOutputDTO) => void;
  className?: string;
};

const FinancialSection = ({
  orderTotal,
  walletTotal,
  requesterTotal,
  serviceTotal,
  payableTotal,
  confirmDisabled = false,
  onOrderSuccess,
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
          onSuccess={onOrderSuccess}
        />
        <BackToShopButton />
      </div>
    </aside>
  );
};

export default FinancialSection;
