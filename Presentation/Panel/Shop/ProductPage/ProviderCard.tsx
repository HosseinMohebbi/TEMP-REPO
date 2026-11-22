import { formatMoneyFa } from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type ProviderCardProps = {
  name: string;
  inStock: number;
  maxOrderCount: number;
  creditWalletBalance: number;
  ApplicantPayable: number;
  selected?: boolean;
  onSelect?: () => void;
  className?: string;
};

function Row({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 text-sm">
      <span className="shrink-0 text-muted">{label}</span>
      <span
        className={`min-w-0 text-end font-bold ${
          accent ? "text-brand" : "text-foreground"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

const ProviderCard = ({
  name,
  inStock,
  maxOrderCount,
  creditWalletBalance,
  ApplicantPayable,
  selected = false,
  onSelect,
  className = "",
}: ProviderCardProps) => {
  const maxOrderLabel =
    maxOrderCount > 0
      ? `${toPersianDigits(maxOrderCount)} عدد`
      : "بدون سقف";

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-2xl border p-4 text-start transition-colors sm:p-5 ${
        selected
          ? "border-brand bg-brand-soft/40"
          : "border-border bg-white hover:border-brand/40"
      } ${className}`}
    >
      <h3 className="text-base font-bold text-brand">
        {toPersianDigits(name)}
      </h3>

      <div className="mt-4 space-y-3">
        <Row
          label="موجودی"
          value={`${toPersianDigits(inStock.toLocaleString("en-US"))} عدد`}
          accent
        />
        <Row label="سقف مجاز در هر سفارش" value={maxOrderLabel} accent />
        <Row
          label="قابل پرداخت از کیف اعتبار گروه:"
          value={`${formatMoneyFa(creditWalletBalance)} تومان`}
        />
        <Row
          label="قابل پرداخت توسط درخواست کننده:"
          value={`${formatMoneyFa(ApplicantPayable)} تومان`}
        />
      </div>
    </button>
  );
};

export default ProviderCard;
