"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { IncreaseCartItemService } from "@/Application/Carts/Services/IncreaseCartItemService";
import { GetProductAvailableCountBySizeColorProviderService } from "@/Application/Products/Services/GetProductAvailableCountBySizeColorProviderService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

export type IncreaseCartItemButtonProps = {
  cartItemId: number;
  productId: number;
  providerId: number;
  colorId: number;
  sizeUnitId: number;
  count: number;
  increaseDisabled?: boolean;
  disabled?: boolean;
  className?: string;
};

const IncreaseCartItemButton = ({
  cartItemId,
  productId,
  providerId,
  colorId,
  sizeUnitId,
  count,
  increaseDisabled = false,
  disabled = false,
  className = "",
}: IncreaseCartItemButtonProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isDisabled = disabled || increaseDisabled || isSubmitting;

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        aria-label="افزایش تعداد"
        disabled={isDisabled}
        onClick={() => {
          if (isDisabled || cartItemId <= 0) {
            return;
          }

          setIsSubmitting(true);
          setError(null);

          void (async () => {
            try {
              const result =
                await new GetProductAvailableCountBySizeColorProviderService(
                  new HttpClient(),
                ).GetAvailableCount({
                  ProductId: productId,
                  ColorId: colorId,
                  SizeUnitId: sizeUnitId,
                  ProviderId: providerId,
                });

              if (count + 1 <= result.MaxAvailable) {
                await new IncreaseCartItemService(new HttpClient()).Increase(
                  cartItemId,
                );
                router.refresh();
              }
            } catch (submitError) {
              setError(
                submitError instanceof Error
                  ? submitError.message
                  : "افزایش تعداد آیتم ناموفق بود.",
              );
            } finally {
              setIsSubmitting(false);
            }
          })();
        }}
        className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus className="size-4" strokeWidth={1.8} aria-hidden />
      </button>

      {error ? (
        <p className="absolute top-full z-10 mt-1 w-36 rounded-lg bg-red-50 px-2 py-1 text-[11px] text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default IncreaseCartItemButton;
