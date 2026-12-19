import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type MinProductCountProgressBarProps = {
  providerName: string;
  min: number;
  count: number;
};

function progressPercent(min: number, count: number): number {
  if (min <= 0) {
    return 100;
  }

  return Math.min(100, Math.max(0, (count / min) * 100));
}

export default function MinProductCountProgressBar({
  providerName,
  min,
  count,
}: MinProductCountProgressBarProps) {
  const safeMin = Math.max(0, min);
  const safeCount = Math.max(0, count);
  const reached = safeCount >= safeMin;
  const percent = progressPercent(safeMin, safeCount);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="min-w-0 truncate font-bold text-foreground">
          {providerName}
        </span>
        <span className={reached ? "text-emerald-600" : "text-red-600"}>
          {toPersianDigits(safeCount)} از {toPersianDigits(safeMin)}
        </span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-gray-100"
        dir="rtl"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={safeMin || 100}
        aria-valuenow={safeCount}
        aria-label={`حداقل تعداد کالای ${providerName}`}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-300 ${
            reached ? "bg-emerald-500" : "bg-red-500"
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
