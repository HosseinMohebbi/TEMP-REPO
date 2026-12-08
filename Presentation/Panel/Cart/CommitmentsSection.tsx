"use client";

const COMMITMENTS = [
  "متعهد می‌شوم اقلام دریافتی را حداکثر تا ۲ هفته پس از تحویل، به‌صورت رایگان بین افراد واجد شرایط توزیع کنم.",
  "متعهد می‌شوم حداکثر تا ۲ هفته پس از تحویل، گزارش کامل توزیع را طبق ضوابط اعلام‌شده در سامانه ثبت کنم.",
  "آگاه هستم که در صورت عدم ثبت گزارش توزیع در مهلت مقرر، امکان ثبت سفارش جدید برایم مسدود خواهد شد.",
] as const;

export type CommitmentsSectionProps = {
  checked: boolean[];
  onChange: (index: number, value: boolean) => void;
  error?: string | null;
  className?: string;
};

const CommitmentsSection = ({
  checked,
  onChange,
  error = null,
  className = "",
}: CommitmentsSectionProps) => {
  return (
    <section
      className={`rounded-3xl border border-amber-200 bg-amber-50 p-4 sm:p-5 ${className}`}
    >
      <h2 className="text-base font-bold text-foreground sm:text-lg">
        تعهدات دریافت و توزیع
      </h2>

      <ul className="mt-4 space-y-3">
        {COMMITMENTS.map((text, index) => (
          <li key={text}>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={checked[index] ?? false}
                onChange={(event) => onChange(index, event.target.checked)}
                className="mt-1 size-4 shrink-0 accent-brand"
              />
              <span className="text-sm leading-7 text-foreground">{text}</span>
            </label>
          </li>
        ))}
      </ul>

      {error ? (
        <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </p>
      ) : null}
    </section>
  );
};

export const COMMITMENTS_COUNT = COMMITMENTS.length;

export default CommitmentsSection;
