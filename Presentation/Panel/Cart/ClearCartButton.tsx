"use client";

import { Trash2 } from "lucide-react";
import { useCart } from "@/Presentation/Panel/useCart";

export type ClearCartButtonProps = {
  label?: string;
  className?: string;
};

const ClearCartButton = ({
  label = "خالی کردن سبد",
  className = "",
}: ClearCartButtonProps) => {
  const { cart, clearCart } = useCart();
  const disabled = cart.items.length === 0;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        clearCart();
      }}
      className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-bold text-red-700 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <Trash2 className="size-3.5" strokeWidth={2.2} aria-hidden />
      <span>{label}</span>
    </button>
  );
};

export default ClearCartButton;
