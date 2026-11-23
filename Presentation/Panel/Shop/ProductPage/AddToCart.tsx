"use client";

import type { CreateOrderCartItem } from "@/Domain/CartContext";
import { useCart } from "@/Presentation/Panel/CartContext";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";

export type AddToCartProps = {
  item: CreateOrderCartItem;
  label?: string;
  className?: string;
  disabled?: boolean;
};

const AddToCart = ({
  item,
  label = "افزودن به سبد خرید",
  className = "",
  disabled = false,
}: AddToCartProps) => {
  const { addToCart } = useCart();

  const canSubmit =
    Number.isFinite(item.productId) &&
    item.productId > 0 &&
    Number.isFinite(item.providerId) &&
    item.providerId > 0 &&
    Number.isFinite(item.count) &&
    item.count > 0;

  return (
    <button
      type="button"
      disabled={disabled || !canSubmit}
      className={`inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      onClick={() => {
        if (!canSubmit) {
          return;
        }

        addToCart({
          productId: item.productId,
          providerId: item.providerId,
          count: item.count,
        });
      }}
    >
      <CartIcon className="size-5 text-white" />
      <span>{label}</span>
    </button>
  );
};

export default AddToCart;
