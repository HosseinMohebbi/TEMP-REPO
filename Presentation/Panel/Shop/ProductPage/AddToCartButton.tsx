"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreateCartItemService } from "@/Application/Carts/Services/CreateCartItemService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";

export type AddToCartButtonProps = {
  productId: number;
  providerId: number;
  colorId: number;
  sizeUnitId: number;
  count: number;
  disabled?: boolean;
  label?: string;
  className?: string;
};

const actionButtonClassName =
  "inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50";

const AddToCartButton = ({
  productId,
  providerId,
  colorId,
  sizeUnitId,
  count,
  disabled = false,
  label = "افزودن به سبد خرید",
  className = "",
}: AddToCartButtonProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isDisabled = disabled || isSubmitting;

  return (
    <div className={`flex w-full flex-col gap-3 ${className}`}>
      <button
        type="button"
        disabled={isDisabled}
        className={actionButtonClassName}
        onClick={() => {
          if (isDisabled) {
            return;
          }

          setIsSubmitting(true);
          setError(null);

          void (async () => {
            try {
              await new CreateCartItemService(new HttpClient()).CreateItem({
                ProductId: productId,
                ProviderId: providerId,
                ColorId: colorId,
                SizeUnitId: sizeUnitId,
                Count: count,
              });
              router.refresh();
            } catch (submitError) {
              setError(
                submitError instanceof Error
                  ? submitError.message
                  : "افزودن به سبد خرید ناموفق بود.",
              );
            } finally {
              setIsSubmitting(false);
            }
          })();
        }}
      >
        <CartIcon className="size-5 text-white" />
        <span>{isSubmitting ? "در حال بررسی..." : label}</span>
      </button>

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default AddToCartButton;
