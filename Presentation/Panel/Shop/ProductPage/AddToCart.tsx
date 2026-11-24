"use client";

import { useRouter } from "next/navigation";
import type { AddToCartInput } from "@/Domain/CartContext";
import { useCart } from "@/Presentation/Panel/useCart";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";

export type AddToCartProps = {
  input: AddToCartInput;
  label?: string;
  className?: string;
  disabled?: boolean;
};

const AddToCart = ({
  input,
  label = "افزودن به سبد خرید",
  className = "",
  disabled = false,
}: AddToCartProps) => {
  const router = useRouter();
  const { addToCart } = useCart();

  const productId = Number(input.item.productId);
  const providerId = Number(input.item.providerId);
  const count = Number(input.item.count);
  const colorId = Number(input.item.colorId);
  const sizeUnitId = Number(input.item.sizeUnitId);
  const maxCount = Number(input.maxCount);

  const canSubmit =
    Number.isFinite(productId) &&
    productId > 0 &&
    Number.isFinite(providerId) &&
    providerId > 0 &&
    Number.isFinite(count) &&
    count > 0 &&
    Number.isFinite(colorId) &&
    colorId > 0 &&
    Number.isFinite(sizeUnitId) &&
    sizeUnitId >= 0 &&
    Number.isFinite(maxCount) &&
    maxCount > 0;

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
          provider: input.provider.trim() || String(providerId),
          maxCount: Math.floor(maxCount),
          item: {
            productId,
            providerId,
            count: Math.floor(count),
            colorId: Math.floor(colorId),
            sizeUnitId: Math.floor(sizeUnitId),
          },
        });
        router.push("/panel/cart");
      }}
    >
      <CartIcon className="size-5 text-white" />
      <span>{label}</span>
    </button>
  );
};

export default AddToCart;
