"use client";

import { useState } from "react";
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const disabled = cart.items.length === 0 || isSubmitting;

  return (
    <div className={`inline-flex flex-col items-end gap-1 ${className}`}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (disabled) {
            return;
          }

          setIsSubmitting(true);
          setError(null);

          void (async () => {
            try {
              await clearCart();
            } catch (submitError) {
              setError(
                submitError instanceof Error
                  ? submitError.message
                  : "خالی کردن سبد ناموفق بود.",
              );
            } finally {
              setIsSubmitting(false);
            }
          })();
        }}
        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-bold text-red-700 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 className="size-3.5" strokeWidth={2.2} aria-hidden />
        <span>{isSubmitting ? "..." : label}</span>
      </button>

      {error ? (
        <p className="max-w-56 rounded-lg bg-red-50 px-2 py-1 text-[11px] text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default ClearCartButton;
