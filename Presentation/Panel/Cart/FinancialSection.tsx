import { Check } from "lucide-react";
import Link from "next/link";
import type { GetCartBillServiceOutputDTO } from "@/Application/Carts/Services/GetCartBillService";
import BackToShopButton from "@/Presentation/Panel/Cart/BackToShopButton";
import FinancialDetails from "@/Presentation/Panel/Cart/FinancialDetails";

export type FinancialSectionProps = {
  bill: GetCartBillServiceOutputDTO;
  confirmDisabled?: boolean;
  className?: string;
};

const FinancialSection = ({
  bill,
  confirmDisabled = false,
  className = "",
}: FinancialSectionProps) => {
  return (
    <aside className={`space-y-3 ${className}`}>
      <FinancialDetails
        orderTotal={bill.TotalOrderAmount}
        walletTotal={bill.WalletWithdrawableAmount}
        requesterTotal={bill.ApplicantPayableAmount}
        serviceTotal={bill.TotalServiceCost}
        payableTotal={bill.BankPayableAmount}
      />

      <div className="flex flex-col gap-2">
        {confirmDisabled ? (
          <button
            type="button"
            disabled
            className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-brand px-4 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Check className="size-4 shrink-0" strokeWidth={2.2} aria-hidden />
            <span>نهایی کردن سفارش</span>
          </button>
        ) : (
          <Link
            href="/panel/cart/review"
            className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
          >
            <Check className="size-4 shrink-0" strokeWidth={2.2} aria-hidden />
            <span>نهایی کردن سفارش</span>
          </Link>
        )}
        <BackToShopButton />
      </div>
    </aside>
  );
};

export default FinancialSection;
