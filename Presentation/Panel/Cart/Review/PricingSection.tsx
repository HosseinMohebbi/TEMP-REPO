import type { GetCartBillServiceOutputDTO } from "@/Application/Carts/Services/GetCartBillService";
import PricingItem from "@/Presentation/Panel/Cart/Review/PricingItem";

type Props = {
  bill: GetCartBillServiceOutputDTO | null;
  error?: string | null;
  className?: string;
};

const PricingSection = ({ bill, error = null, className = "" }: Props) => {
  return (
    <section
      className={`min-w-0 overflow-hidden rounded-3xl bg-brand p-3.5 text-white sm:p-4 ${className}`}
    >
      <h2 className="text-sm font-bold sm:text-base">جزئیات پرداخت</h2>

      {error ? (
        <p className="mt-2 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs text-white">
          {error}
        </p>
      ) : null}

      {bill ? (
        <>
          <div className="mt-1">
            <PricingItem
              label="مجموع مبلغ سفارش"
              value={bill.TotalOrderAmount}
            />
            <PricingItem
              label="مجموع قابل پرداخت از کیف اعتبار گروه"
              value={bill.WalletWithdrawableAmount}
            />
            <PricingItem
              label="قابل پرداخت توسط درخواست کننده"
              value={bill.ApplicantPayableAmount}
            />
            <PricingItem
              label="مجموع هزینه خدمات"
              value={bill.TotalServiceCost}
              dashed={false}
            />
          </div>

          <div className="mt-1 border-t border-white/35 pt-1.5">
            <PricingItem
              label="مجموع مبلغ پرداختی توسط درخواست کننده"
              value={bill.BankPayableAmount}
              dashed={false}
              emphasize
            />
          </div>
        </>
      ) : null}

      <div className="mt-3 rounded-xl bg-[#eef6f3] px-3 py-2.5 text-center text-xs leading-6 text-foreground">
        هزینه حمل به‌صورت پس‌کرایه به شرکت حمل پرداخت می‌شود و جزو مبلغ پرداخت
        آنلاین برسان نیست.
      </div>
    </section>
  );
};

export default PricingSection;
