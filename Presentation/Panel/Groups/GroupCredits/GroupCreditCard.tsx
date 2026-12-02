import { formatIsoDateFa } from "@/Application/utils/date";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import SwitchButton from "@/Presentation/Panel/ui/SwitchButton";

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

        <SwitchButton
          checked={isActive}
          disabled={isToggling}
          onChange={onToggleStatus}
          className="shrink-0 self-start"
        />
      </div>
    </article>
  );
}
