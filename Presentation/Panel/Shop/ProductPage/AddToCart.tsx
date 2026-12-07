"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CreateOrderCartItem } from "@/Domain/CartContext";
import { useCart } from "@/Presentation/Panel/useCart";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";

export type AddToCartProps = {
  item: CreateOrderCartItem;
  max: number;
  label?: string;
  className?: string;
  disabled?: boolean;
};

const AddToCart = ({
  item,
  max,
  label = "افزودن به سبد خرید",
  className = "",
  disabled = false,
}: AddToCartProps) => {
  const router = useRouter();
  const { cart, addToCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const productId = Number(item.productId);
  const providerId = Number(item.providerId);
  const count = Number(item.count);
  const colorId = Number(item.colorId);
  const sizeUnitId = Number(item.sizeUnitId);
  const maxCount = Math.floor(Number(max));

  const existingCount =
    cart.items.find(
      (entry) =>
        entry.productId === productId &&
        entry.providerId === providerId &&
        entry.colorId === colorId &&
        entry.sizeUnitId === sizeUnitId,
    )?.count ?? 0;

  const remaining = Math.max(0, maxCount - existingCount);
  const addCount = Math.min(Math.floor(count), remaining);

  const canSubmit =
    Number.isFinite(productId) &&
    productId > 0 &&
    Number.isFinite(providerId) &&
    providerId > 0 &&
    Number.isFinite(colorId) &&
    colorId > 0 &&
    Number.isFinite(sizeUnitId) &&
    sizeUnitId > 0 &&
    Number.isFinite(maxCount) &&
    maxCount > 0 &&
    addCount > 0 &&
    !isSubmitting;

  return (
    <div className={`flex w-full flex-col gap-1.5 ${className}`}>
      <button
        type="button"
        disabled={disabled || !canSubmit}
        className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
        onClick={() => {
          if (!canSubmit) {
            return;
          }

          setIsSubmitting(true);
          setError(null);

          void (async () => {
            try {
              await addToCart({
                items: [
                  {
                    productId,
                    providerId,
                    count: addCount,
                    colorId: Math.floor(colorId),
                    sizeUnitId: Math.floor(sizeUnitId),
                  },
                ],
              });
              router.push("/panel/cart");
            } catch (submitError) {
              setError(
                submitError instanceof Error
                  ? submitError.message
                  : "افزودن به سبد خرید ناموفق بود.",
              );
            } finally {
              setIsSubmitting(false);
            }
          })();
        }}
      >
        <CartIcon className="size-5 text-white" />
        <span>{isSubmitting ? "در حال بررسی..." : label}</span>
      </button>

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default AddToCart;
