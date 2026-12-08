import { formatMoneyFa } from "@/Domain/Contents/ProductContent";

type Props = {
  label: string;
  value: number;
  dashed?: boolean;
  emphasize?: boolean;
};

const PricingItem = ({
  label,
  value,
  dashed = true,
  emphasize = false,
}: Props) => {
  return (
    <div
      className={`flex items-start justify-between gap-2 py-2 sm:items-center ${
        dashed ? "border-b border-dashed border-white/25" : ""
      }`}
    >
      <span
        className={`min-w-0 text-xs leading-5 sm:text-sm ${
          emphasize ? "font-bold text-white" : "font-medium text-white/95"
        }`}
      >
        {label}
      </span>
      {emphasize ? (
        <p className="shrink-0 whitespace-nowrap text-start sm:text-end">
          <span className="text-lg font-bold text-[#e2b06f] sm:text-xl">
            {formatMoneyFa(value)}
          </span>{" "}
          <span className="text-xs text-white/80 sm:text-sm">تومان</span>
        </p>
      ) : (
        <span className="shrink-0 whitespace-nowrap text-xs text-white sm:text-sm">
          {formatMoneyFa(value)} تومان
        </span>
      )}
    </div>
  );
};

export default PricingItem;
