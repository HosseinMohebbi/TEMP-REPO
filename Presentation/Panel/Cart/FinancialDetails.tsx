"use client";

import FinancialDetailRow from "@/Presentation/Panel/Cart/FinancialDetailRow";
import FinancialPayableTotal from "@/Presentation/Panel/Cart/FinancialPayableTotal";

export type FinancialDetailsProps = {
  orderTotal: number;
  walletTotal: number;
  requesterTotal: number;
  serviceTotal: number;
  payableTotal: number;
  className?: string;
};

const FinancialDetails = ({
  orderTotal,
  walletTotal,
  requesterTotal,
  serviceTotal,
  payableTotal,
  className = "",
}: FinancialDetailsProps) => {
  return (
    <section
      className={`min-w-0 overflow-hidden rounded-3xl bg-brand p-4 text-white sm:p-6 ${className}`}
    >
      <h2 className="text-lg font-bold sm:text-xl">جزئیات پرداخت</h2>

      <div className="mt-2">
        <FinancialDetailRow label="مجموع مبلغ سفارش" amount={orderTotal} />
        <FinancialDetailRow
          label="مجموع قابل پرداخت از کیف اعتبار گروه"
          amount={walletTotal}
        />
        <FinancialDetailRow
          label="مجموع قابل پرداخت توسط درخواست کننده"
          amount={requesterTotal}
        />
        <FinancialDetailRow
          label="مجموع هزینه خدمات"
          amount={serviceTotal}
          dashed={false}
        />
      </div>

      <FinancialPayableTotal amount={payableTotal} />
    </section>
  );
};

export default FinancialDetails;
