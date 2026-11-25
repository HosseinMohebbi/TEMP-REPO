"use client";

import { Trash2 } from "lucide-react";
import type { CreateOrderCartItem } from "@/Domain/CartContext";
import { useCart } from "@/Presentation/Panel/useCart";

export type RemoveFromCartButtonProps = {
  item: CreateOrderCartItem;
  label?: string;
  className?: string;
};

const RemoveFromCartButton = ({
  item,
  label = "حذف",
  className = "",
}: RemoveFromCartButtonProps) => {
  const { removeFromCart } = useCart();

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => {
        removeFromCart(item);
      }}
      className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-bold text-red-700 transition-colors hover:bg-red-100 ${className}`}
    >
      <Trash2 className="size-3.5" strokeWidth={2.2} aria-hidden />
      <span>{label}</span>
    </button>
  );
};

export default RemoveFromCartButton;
