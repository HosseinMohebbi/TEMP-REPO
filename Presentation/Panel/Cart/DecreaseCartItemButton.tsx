"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Trash2 } from "lucide-react";
import { ReduceCartItemService } from "@/Application/Carts/Services/ReduceCartItemService";
import { RemoveCartItemService } from "@/Application/Carts/Services/RemoveCartItemService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

export type DecreaseCartItemButtonProps = {
  cartItemId: number;
  count: number;
  disabled?: boolean;
  className?: string;
};

const DecreaseCartItemButton = ({
  cartItemId,
  count,
  disabled = false,
  className = "",
}: DecreaseCartItemButtonProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const showTrash = count <= 1;
  const isDisabled = disabled || isSubmitting;

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        aria-label={showTrash ? "حذف از سبد" : "کاهش تعداد"}
        disabled={isDisabled}
        onClick={() => {
          if (isDisabled || cartItemId <= 0) {
            return;
          }

          setIsSubmitting(true);
          setError(null);

          void (async () => {
            try {
              if (count <= 1) {
                await new RemoveCartItemService(new HttpClient()).Remove(
                  cartItemId,
                );
              } else {
                await new ReduceCartItemService(new HttpClient()).Reduce(
                  cartItemId,
                );
              }
              router.refresh();
            } catch (submitError) {
              setError(
                submitError instanceof Error
                  ? submitError.message
                  : "کاهش تعداد آیتم ناموفق بود.",
              );
            } finally {
              setIsSubmitting(false);
            }
          })();
        }}
        className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
      >
        {showTrash ? (
          <Trash2 className="size-4" strokeWidth={1.8} aria-hidden />
        ) : (
          <Minus className="size-4" strokeWidth={1.8} aria-hidden />
        )}
      </button>

      {error ? (
        <p className="absolute top-full z-10 mt-1 w-36 rounded-lg bg-red-50 px-2 py-1 text-[11px] text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default DecreaseCartItemButton;
