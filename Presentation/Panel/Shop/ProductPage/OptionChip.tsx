import Link from "next/link";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OptionChipProps = {
  label: string;
  count?: number;
  selected?: boolean;
  href: string;
  className?: string;
};

const OptionChip = ({
  label,
  count,
  selected = false,
  href,
  className = "",
}: OptionChipProps) => {
  const hasCount = Number.isFinite(count) && (count as number) >= 0;

  return (
    <Link
      href={href}
      className={`inline-block rounded-xl border px-3 py-2 text-sm font-medium transition-colors ${
        selected
          ? "border-brand bg-brand text-white"
          : "border-border bg-white text-foreground hover:border-brand hover:text-brand"
      } ${className}`}
    >
      <span>{toPersianDigits(label)}</span>
      {hasCount ? (
        <span
          className={`ms-2 text-xs ${selected ? "text-white/85" : "text-muted"}`}
        >
          ({toPersianDigits(`موجودی: ${count}`)})
        </span>
      ) : null}
    </Link>
  );
};

export default OptionChip;
