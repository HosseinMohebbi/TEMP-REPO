"use client";

import type { ReactNode } from "react";

type Term = {
  id: string;
  content: ReactNode;
};

const TERMS: Term[] = [
  {
    id: "distribute",
    content: (
      <>
        متعهد می‌شوم اقلام دریافتی را حداکثر ظرف مدت{" "}
        <span className="font-bold text-[#c45c2a]">۲ هفته پس از تحویل</span>،
        به‌صورت رایگان و در میان افراد واجد شرایط توزیع کنم.
      </>
    ),
  },
  {
    id: "report",
    content: (
      <>
        متعهد می‌شوم حداکثر تا پایان مهلت{" "}
        <span className="font-bold text-[#c45c2a]">
          ۲ هفته‌ای پس از تحویل اقلام
        </span>
        ، گزارش توزیع را به‌صورت کامل و مطابق با ضوابط تعیین‌شده در سامانه ثبت
        کنم.
      </>
    ),
  },
  {
    id: "block",
    content: (
      <>
        آگاهی دارم که در صورت عدم ثبت گزارش توزیع در مهلت مقرر، امکان ثبت سفارش
        جدید تا زمان انجام این تعهد برای من مسدود خواهد شد. همچنین، حق پیگیری
        موضوع از طریق مراجع قانونی برای ارسال‌کننده اقلام محفوظ خواهد بود.
      </>
    ),
  },
];

export type TermsSectionProps = {
  checked?: boolean[];
  onChange?: (index: number, value: boolean) => void;
  error?: string | null;
  className?: string;
};

const TermsSection = ({
  checked,
  onChange,
  error = null,
  className = "",
}: TermsSectionProps) => {
  return (
    <section
      className={`rounded-2xl border border-[#e8c4a8] bg-[#fff8f0] p-4 sm:rounded-3xl sm:p-5 ${className}`}
    >
      <h2 className="text-base font-bold text-[#c45c2a] sm:text-lg">
        تعهدات دریافت و توزیع
      </h2>

      <ul className="mt-4 space-y-4">
        {TERMS.map((term, index) => (
          <li key={term.id}>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={checked?.[index] ?? false}
                onChange={(event) => onChange?.(index, event.target.checked)}
                className="mt-1 size-4 shrink-0 rounded border-border accent-[#c45c2a]"
              />
              <span className="text-sm leading-7 text-[#4b5563]">
                {term.content}
              </span>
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

export const TERMS_COUNT = TERMS.length;

export default TermsSection;
