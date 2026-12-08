import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type Props = {
  title: string;
  value: string | string[];
};

const DetailItem = ({ title, value }: Props) => {
  const displayValue = Array.isArray(value)
    ? value.length > 0
      ? value.map((item) => toPersianDigits(item)).join("، ")
      : "—"
    : toPersianDigits(value || "—");

  return (
    <div className="flex items-start justify-between gap-4 border-b border-dashed border-border py-3 text-sm last:border-b-0">
      <span className="shrink-0 text-muted">{title}</span>
      <span className="min-w-0 text-end font-semibold text-foreground">
        {displayValue}
      </span>
    </div>
  );
};

export default DetailItem;
