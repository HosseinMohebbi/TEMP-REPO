import type { ReactNode } from "react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type CountCardProps = {
  title: string;
  count: number;
  color: string;
  icon: ReactNode;
  subText: string;
};

const CountCard = ({ title, count, color, icon, subText }: CountCardProps) => {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border/60 p-5 ${color}`}
    >
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 text-right">
          <p className="text-sm font-bold text-foreground">{title}</p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-foreground">
            {toPersianDigits(count)}
          </p>
          <p className="mt-2 text-sm text-muted">{subText}</p>
        </div>

        <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-white text-brand">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default CountCard;
