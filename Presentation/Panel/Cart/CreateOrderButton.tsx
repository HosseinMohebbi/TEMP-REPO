"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { CreateOrderAddressInputDTO } from "@/Application/Orders/DTOs/Inputs/CreateOrderInputDTO";
import type { CreateOrderOutputDTO } from "@/Application/Orders/DTOs/Outputs/CreateOrderOutputDTO";
import { CreateOrderService } from "@/Application/Orders/Services/CreateOrderService";
import type { CartItemDTO } from "@/Application/Carts/DTOs/CartItemDTO";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

export type CreateOrderButtonProps = {
  address: CreateOrderAddressInputDTO;
  acceptTerms: boolean;
  label?: string;
  disabled?: boolean;
  className?: string;
  onBeforeSubmit?: () => boolean;
  onSuccess?: (result: CreateOrderOutputDTO) => void;
};

const CreateOrderButton = ({
  address,
  acceptTerms,
  label = "نهایی کردن سفارش",
  disabled = false,
  className = "",
  onBeforeSubmit,
  onSuccess,
}: CreateOrderButtonProps) => {
  const cart = { items: [] as CartItemDTO[] };
  const clearCart = async () => {};
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = !disabled && cart.items.length > 0 && !isSubmitting;

  return (
    <div className={`flex min-w-0 w-full flex-col gap-1.5 ${className}`}>
      <button
        type="button"
        disabled={!canSubmit}
        onClick={() => {
          if (!canSubmit) {
            return;
          }

          if (onBeforeSubmit && !onBeforeSubmit()) {
            return;
          }

          setIsSubmitting(true);
          setError(null);

          void (async () => {
            try {
              const result = await new CreateOrderService(
                new HttpClient(),
              ).Create({
                Cart: cart,
                AcceptTerms: acceptTerms,
                Address: address,
              });
              try {
                await clearCart();
              } catch {
                // Order is already created; local cart is still reset when clear succeeds.
              }
              onSuccess?.(result);
            } catch (submitError) {
              setError(
                submitError instanceof Error
                  ? submitError.message
                  : "ثبت سفارش ناموفق بود.",
              );
            } finally {
              setIsSubmitting(false);
            }
          })();
        }}
        className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Check className="size-4 shrink-0" strokeWidth={2.2} aria-hidden />
        <span>{isSubmitting ? "در حال ثبت..." : label}</span>
      </button>

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default CreateOrderButton;
