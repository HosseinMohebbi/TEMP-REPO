"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { formatMoneyFa } from "@/Domain/Contents/ProductContent";

export type SuccessfullResultProps = {
  orderId: number;
  totalCost?: number;
  message?: string;
  className?: string;
};

const SuccessfullResult = ({
  orderId,
  totalCost,
  message = "سفارش شما با موفقیت ثبت شد.",
  className = "",
}: SuccessfullResultProps) => {
  return (
    <section
      className={`rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8 ${className}`}
      role="status"
      aria-live="polite"
    >
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-brand text-white">
          <Check className="size-7" strokeWidth={2.4} aria-hidden />
        </span>

        <div className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">{message}</h2>
          <p className="text-sm text-muted">
            شماره سفارش: {toPersianDigits(String(orderId))}
          </p>
          {totalCost != null && Number.isFinite(totalCost) ? (
            <p className="text-sm text-muted">
              مبلغ کل: {formatMoneyFa(totalCost)} تومان
            </p>
          ) : null}
        </div>

        <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
          <Link
            href="/panel/orders"
            className="inline-flex h-11 items-center justify-center rounded-2xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
          >
            مشاهده سفارش‌ها
          </Link>
          <Link
            href="/panel/shop"
            className="inline-flex h-11 items-center justify-center rounded-2xl bg-brand-soft px-5 text-sm font-bold text-brand transition-colors hover:bg-brand-soft/80"
          >
            بازگشت به فروشگاه
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SuccessfullResult;
