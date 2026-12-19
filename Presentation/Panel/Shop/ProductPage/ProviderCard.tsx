import Link from "next/link";
import { formatMoneyFa } from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type ProviderCardProps = {
  name: string;
  inStock: number;
  maxOrderCount: number;
  creditWalletBalance: number;
  ApplicantPayable: number;
  selected?: boolean;
  href: string;
  className?: string;
};

function Row({
  label,
  value,
  amount,
  accent = false,
}: {
  label: string;
  value?: string;
  amount?: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 text-sm">
      <span className="shrink-0 text-muted">{label}</span>
      <span
        className={`min-w-0 text-end ${
          accent ? "text-brand" : "text-foreground"
        }`}
      >
        {amount ? (
          <>
            <span className="text-xs font-bold">{amount}</span>
            <span className="ms-1 text-[10px] font-normal">تومان</span>
          </>
        ) : (
          <span className="font-bold">{value}</span>
        )}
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
  href,
  className = "",
}: ProviderCardProps) => {
  const maxOrderLabel =
    maxOrderCount > 0
      ? `${toPersianDigits(maxOrderCount)} عدد`
      : "بدون سقف";

  return (
    <Link
      href={href}
      className={`block w-full rounded-2xl border p-4 text-start transition-colors sm:p-5 ${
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
          amount={formatMoneyFa(creditWalletBalance)}
        />
        <Row
          label="قابل پرداخت توسط درخواست کننده:"
          amount={formatMoneyFa(ApplicantPayable)}
        />
      </div>
    </Link>
  );
};

export default ProviderCard;
