"use client";

import { useRouter } from "next/navigation";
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
    addCount > 0;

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
      }}
    >
      <CartIcon className="size-5 text-white" />
      <span>{label}</span>
    </button>
  );
};

export default AddToCart;
