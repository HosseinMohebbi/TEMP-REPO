type FinancialDetailItemProps = {
  title: string;
  value?: string;
  dashed?: boolean;
};

const FinancialDetailItem = ({
  title,
  value = "به زودی",
  dashed = true,
}: FinancialDetailItemProps) => {
  return (
    <div
      className={`flex items-start justify-between gap-3 py-3 ${
        dashed ? "border-b border-dashed border-white/25" : ""
      }`}
    >
      <span className="shrink-0 text-sm text-white/80 sm:text-base">{title}</span>
      <span className="min-w-0 text-end text-sm font-bold text-white sm:text-base">
        {value}
      </span>
    </div>
  );
};

export default FinancialDetailItem;
