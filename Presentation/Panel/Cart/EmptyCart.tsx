"use client";

import Link from "next/link";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";

export type EmptyCartProps = {
  className?: string;
};

const EmptyCart = ({ className = "" }: EmptyCartProps) => {
  return (
    <section
      className={`rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8 ${className}`}
    >
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
          <CartIcon className="size-7" />
        </span>
        <div className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">سبد خرید خالی است</h2>
          <p className="text-sm text-muted">
            از فروشگاه کالا انتخاب کنید و به سبد اضافه کنید.
          </p>
        </div>
        <Link
          href="/panel/shop"
          className="inline-flex h-11 items-center justify-center rounded-2xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
        >
          رفتن به فروشگاه
        </Link>
      </div>
    </section>
  );
};

export default EmptyCart;
