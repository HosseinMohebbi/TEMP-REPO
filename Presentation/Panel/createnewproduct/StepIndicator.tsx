import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type StepIndicatorProps = {
  step: number;
  text: string;
  isActive: boolean;
};

const StepIndicator = ({ step, text, isActive }: StepIndicatorProps) => {
  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl px-4 py-2.5 transition-colors ${
        isActive
          ? "bg-brand-soft text-brand shadow-sm"
          : "border border-border bg-white text-muted"
      }`}
    >
      <span
        className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
          isActive
            ? "bg-white text-brand"
            : "border border-border bg-surface text-muted"
        }`}
      >
        {toPersianDigits(step)}
      </span>
      <span className="text-sm font-semibold">{text}</span>
    </div>
  );
};

export default StepIndicator;
