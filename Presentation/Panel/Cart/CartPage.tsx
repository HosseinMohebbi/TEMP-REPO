"use client";

import Link from "next/link";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { useCart } from "@/Presentation/Panel/CartContext";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";

export default function CartPage() {
  const {
    cart,
    updateItemCount,
    removeFromCart,
    clearCart,
  } = useCart();

  const items = cart.items;
  const totalCount = items.reduce((sum, item) => sum + item.count, 0);

  if (items.length === 0) {
    return (
      <section className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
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
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border bg-white px-4 py-3 shadow-sm sm:px-5">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <CartIcon className="size-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-foreground sm:text-lg">
              سبد خرید
            </h2>
            <p className="text-sm text-muted">
              {toPersianDigits(String(items.length))} قلم · جمع تعداد{" "}
              {toPersianDigits(String(totalCount))}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="rounded-xl border border-border px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
        >
          خالی کردن سبد
        </button>
      </div>

      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={`${item.productId}-${item.providerId}`}
            className="rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-sm font-bold text-foreground">
                  کالا #{toPersianDigits(String(item.productId))}
                </p>
                <p className="text-sm text-muted">
                  تأمین‌کننده #{toPersianDigits(String(item.providerId))}
                </p>
                <Link
                  href={`/panel/shop/product/${item.productId}`}
                  className="inline-block text-sm font-medium text-brand hover:text-brand-dark"
                >
                  مشاهده کالا
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center overflow-hidden rounded-xl border border-border">
                  <button
                    type="button"
                    aria-label="کاهش تعداد"
                    className="h-10 w-10 text-lg font-bold text-foreground transition-colors hover:bg-surface"
                    onClick={() =>
                      updateItemCount(
                        item.productId,
                        item.providerId,
                        item.count - 1,
                      )
                    }
                  >
                    −
                  </button>
                  <span className="flex h-10 min-w-12 items-center justify-center border-x border-border px-3 text-sm font-bold">
                    {toPersianDigits(String(item.count))}
                  </span>
                  <button
                    type="button"
                    aria-label="افزایش تعداد"
                    className="h-10 w-10 text-lg font-bold text-foreground transition-colors hover:bg-surface"
                    onClick={() =>
                      updateItemCount(
                        item.productId,
                        item.providerId,
                        item.count + 1,
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    removeFromCart(item.productId, item.providerId)
                  }
                  className="h-10 rounded-xl border border-border px-3 text-sm font-medium text-muted transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                >
                  حذف
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
