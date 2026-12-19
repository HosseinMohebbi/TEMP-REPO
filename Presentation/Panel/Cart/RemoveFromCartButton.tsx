"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { RemoveCartItemService } from "@/Application/Carts/Services/RemoveCartItemService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

export type RemoveFromCartButtonProps = {
  cartItemId: number;
  label?: string;
  className?: string;
};

const RemoveFromCartButton = ({
  cartItemId,
  label = "حذف",
  className = "",
}: RemoveFromCartButtonProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className={`inline-flex flex-col items-stretch gap-1 ${className}`}>
      <button
        type="button"
        aria-label={label}
        disabled={isSubmitting}
        onClick={() => {
          if (isSubmitting) {
            return;
          }

          if (!Number.isFinite(cartItemId) || cartItemId <= 0) {
            setError("شناسه آیتم سبد نامعتبر است.");
            return;
          }

          setIsSubmitting(true);
          setError(null);

          void (async () => {
            try {
              await new RemoveCartItemService(new HttpClient()).Remove(
                cartItemId,
              );
              router.refresh();
            } catch (submitError) {
              setError(
                submitError instanceof Error
                  ? submitError.message
                  : "حذف از سبد خرید ناموفق بود.",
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
        <p className="max-w-48 rounded-lg bg-red-50 px-2 py-1 text-[11px] text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default RemoveFromCartButton;
