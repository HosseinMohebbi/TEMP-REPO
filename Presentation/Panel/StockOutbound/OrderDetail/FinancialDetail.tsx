import FinancialDetailItem from "@/Presentation/Panel/StockOutbound/OrderDetail/FinancialDetailItem";

const COMING_SOON = "به زودی";

const FinancialDetail = () => {
  return (
    <div className="rounded-2xl bg-brand p-4 text-white shadow-sm sm:p-5">
      <h2 className="mb-2 text-base font-bold sm:text-lg">جزئیات پرداخت</h2>

      <FinancialDetailItem title="مجموع مبلغ سفارش" value={COMING_SOON} />
      <FinancialDetailItem
        title="مجموع پرداخت شده از کیف اعتبار گروه"
        value={COMING_SOON}
      />
      <FinancialDetailItem
        title="مجموع پرداخت شده توسط درخواست کننده"
        value={COMING_SOON}
      />
      <FinancialDetailItem
        title="مجموع هزینه خدمات"
        value={COMING_SOON}
        dashed={false}
      />

      <div className="mt-1 border-t border-white/35 pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 whitespace-nowrap text-sm font-bold leading-7 text-white sm:text-base">
            مجموع مبلغ پرداختی توسط درخواست کننده
          </p>
          <p className="shrink-0 text-end text-lg font-bold text-[#e2b06f] sm:text-2xl">
            {COMING_SOON}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinancialDetail;
