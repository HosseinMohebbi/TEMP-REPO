"use client";

import Link from "next/link";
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

const AddToCart = ({
  item,
  max,
  label = "افزودن به سبد خرید",
  className = "",
  disabled = false,
}: AddToCartProps) => {
  const { cart, addToCart, removeFromCart, increaseItemCount, decreaseItemCount } =
    useCart();

  const productId = Number(item.productId);
  const providerId = Number(item.providerId);
  const colorId = Number(item.colorId);
  const sizeUnitId = Number(item.sizeUnitId);
  const maxCount = Math.floor(Number(max));

  const lineItem: CreateOrderCartItem = {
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

  const canSubmit =
    !disabled &&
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
    existingCount < maxCount;

  const increaseDisabled = existingCount >= maxCount;

  if (existingCount > 0) {
    return (
      <div className={`flex flex-col gap-3 ${className}`}>
        <div className="flex justify-center">
          <QuantityBox
            quantity={existingCount}
            increaseDisabled={increaseDisabled}
            onIncrease={() => {
              if (increaseDisabled) {
                return;
              }
              increaseItemCount(lineItem, 1);
            }}
            onDecrease={() => {
              if (existingCount <= 1) {
                removeFromCart(lineItem);
                return;
              }
              decreaseItemCount(lineItem, 1);
            }}
          />
        </div>

        <Link
          href="/panel/cart"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-brand bg-brand-soft px-5 text-sm font-bold text-brand transition-colors hover:bg-brand-soft/80"
        >
          مشاهده سبد خرید
        </Link>
      </div>
    );
  }

  return (
    <button
      type="button"
      disabled={!canSubmit}
      className={`inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      onClick={() => {
        if (!canSubmit) {
          return;
        }

        addToCart({
          items: [lineItem],
        });
      }}
    >
      <CartIcon className="size-5 text-white" />
      <span>{label}</span>
    </button>
  );
};

export default AddToCart;
