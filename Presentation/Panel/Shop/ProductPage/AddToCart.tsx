"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CreateOrderCartItem } from "@/Domain/CartContext";
import QuantityBox from "@/Presentation/Panel/Cart/QuantityBox";
import { useCart } from "@/Presentation/Panel/useCart";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";

export type AddToCartProps = {
  item: CreateOrderCartItem;
  max: number;
  label?: string;
  className?: string;
  disabled?: boolean;
};

const actionButtonClassName =
  "inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50";

const AddToCart = ({
  item,
  max,
  label = "افزودن به سبد خرید",
  className = "",
  disabled = false,
}: AddToCartProps) => {
  const router = useRouter();
  const {
    cart,
    addToCart,
    increaseItemCount,
    decreaseItemCount,
    removeFromCart,
  } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const productId = Number(item.productId);
  const providerId = Number(item.providerId);
  const colorId = Number(item.colorId);
  const sizeUnitId = Number(item.sizeUnitId);
  const maxCount = Math.floor(Number(max));

  const line: CreateOrderCartItem = {
    productId,
    providerId,
    count: 1,
    colorId: Math.floor(colorId),
    sizeUnitId: Math.floor(sizeUnitId),
  };

  const existingCount =
    cart.items.find(
      (entry) =>
        entry.productId === productId &&
        entry.providerId === providerId &&
        entry.colorId === colorId &&
        entry.sizeUnitId === sizeUnitId,
    )?.count ?? 0;

  const inCart = existingCount > 0;
  const canChangeQuantity =
    Number.isFinite(productId) &&
    productId > 0 &&
    Number.isFinite(providerId) &&
    providerId > 0 &&
    Number.isFinite(colorId) &&
    colorId > 0 &&
    Number.isFinite(sizeUnitId) &&
    sizeUnitId > 0 &&
    Number.isFinite(maxCount) &&
    maxCount > 0;

  const canSubmit = canChangeQuantity && !inCart && !isSubmitting;

  const run = async (action: () => Promise<void>, fallback: string) => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await action();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : fallback);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`flex w-full flex-col gap-3 ${className}`}>
      {inCart ? (
        <>
          <div className="flex justify-center">
            <QuantityBox
              quantity={existingCount}
              disabled={isSubmitting || !canChangeQuantity}
              increaseDisabled={existingCount >= maxCount}
              onDecrease={() => {
                void run(async () => {
                  if (existingCount <= 1) {
                    await removeFromCart(line);
                    return;
                  }

                  await decreaseItemCount(line, 1);
                }, "کاهش تعداد ناموفق بود.");
              }}
              onIncrease={() => {
                if (existingCount >= maxCount) {
                  return;
                }

                void run(
                  () => increaseItemCount(line, 1),
                  "افزایش تعداد ناموفق بود.",
                );
              }}
            />
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            className={actionButtonClassName}
            onClick={() => {
              router.push("/panel/cart");
            }}
          >
            <CartIcon className="size-5 text-white" />
            <span>رفتن به سبد خرید</span>
          </button>
        </>
      ) : (
        <button
          type="button"
          disabled={disabled || !canSubmit}
          className={actionButtonClassName}
          onClick={() => {
            if (!canSubmit) {
              return;
            }

            void run(
              () =>
                addToCart({
                  items: [line],
                }),
              "افزودن به سبد خرید ناموفق بود.",
            );
          }}
        >
          <CartIcon className="size-5 text-white" />
          <span>{isSubmitting ? "در حال بررسی..." : label}</span>
        </button>
      )}

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default AddToCart;
