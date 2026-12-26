import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type SpecItemProps = {
  label: string;
  value: string;
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
};

const SpecItem = ({
  label,
  value,
  className = "",
  labelClassName = "text-foreground",
  valueClassName = "text-muted",
}: SpecItemProps) => {
  return (
    <span className={`inline-flex flex-wrap gap-1 text-sm ${className}`}>
      <span className={`font-medium ${labelClassName}`}>{label}:</span>
      <span className={valueClassName}>{toPersianDigits(value || "—")}</span>
    </span>
  );
};

export default SpecItem;
