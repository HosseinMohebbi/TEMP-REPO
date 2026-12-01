import { formatIsoDateFa } from "@/Application/utils/date";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type GroupCreditCardProps = {
  index: number;
  amount: number;
  startsAt: string;
  endsAt: string;
  isActive: boolean;
  isToggling: boolean;
  onToggleStatus: () => void;
};

export function GroupCreditCard({
  index,
  amount,
  startsAt,
  endsAt,
  isActive,
  isToggling,
  onToggleStatus,
}: GroupCreditCardProps) {
  return (
    <article className="rounded-xl border border-brand/30 bg-brand-soft/40 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2 text-start">
          <h3 className="text-sm font-bold text-brand sm:text-base">
            اعتبار {toPersianDigits(index)} —{" "}
            {toPersianDigits(amount.toLocaleString("en-US"))} تومان
          </h3>
          <dl className="grid gap-1 text-sm text-foreground sm:grid-cols-2 sm:gap-x-6">
            <div className="flex flex-wrap items-center gap-1.5">
              <dt className="text-muted">تاریخ شروع اعتبار:</dt>
              <dd>{formatIsoDateFa(startsAt)}</dd>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <dt className="text-muted">تاریخ پایان اعتبار:</dt>
              <dd>{formatIsoDateFa(endsAt)}</dd>
            </div>
          </dl>
        </div>

        <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start">
          <input
            type="checkbox"
            role="switch"
            checked={isActive}
            disabled={isToggling}
            onChange={onToggleStatus}
            className="peer sr-only"
          />
          <span
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
              isActive ? "bg-brand" : "bg-border"
            }`}
          >
            <span
              className={`absolute top-1 size-4 rounded-full bg-white transition-all ${
                isActive ? "start-6" : "start-1"
              }`}
            />
          </span>
          <span className="text-xs text-muted">
            {isActive ? "فعال" : "غیرفعال"}
          </span>
        </label>
      </div>
    </article>
  );
}
