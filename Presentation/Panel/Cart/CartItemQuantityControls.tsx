"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { GetCartPageItemServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartPageServiceOutputDTO";
import { SetCartItemCountService } from "@/Application/Carts/Services/SetCartItemCountService";
import {
  toEnglishDigits,
  toPersianDigits,
} from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DecreaseCartItemButton from "@/Presentation/Panel/Cart/DecreaseCartItemButton";
import IncreaseCartItemButton from "@/Presentation/Panel/Cart/IncreaseCartItemButton";

export type CartItemQuantityControlsProps = {
  item: GetCartPageItemServiceOutputDTO;
  className?: string;
};

function parseQuantity(value: string): number | null {
  const digits = toEnglishDigits(value).replace(/[^\d]/g, "");
  if (!digits) {
    return null;
  }

  const parsed = Number(digits);
  if (!Number.isFinite(parsed)) {
    return null;
  }

  return Math.floor(parsed);
}

const CartItemQuantityControls = ({
  item,
  className = "",
}: CartItemQuantityControlsProps) => {
  const router = useRouter();
  const safeCount =
    Number.isFinite(item.Count) && item.Count > 0 ? Math.floor(item.Count) : 1;
  const maxAvailable =
    item.MaxAvailable != null && Number.isFinite(item.MaxAvailable)
      ? Math.max(0, Math.floor(item.MaxAvailable))
      : null;
  const [draft, setDraft] = useState(toPersianDigits(String(safeCount)));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDraft(toPersianDigits(String(safeCount)));
  }, [safeCount]);

  const commitQuantity = () => {
    if (isSubmitting) {
      return;
    }

    const parsed = parseQuantity(draft);
    if (parsed == null || parsed <= 0) {
      setDraft(toPersianDigits(String(safeCount)));
      setError("تعداد باید بیشتر از صفر باشد.");
      return;
    }

    let nextCount = parsed;
    if (maxAvailable != null && parsed > maxAvailable) {
      if (maxAvailable <= 0) {
        setDraft(toPersianDigits(String(safeCount)));
        setError(
          `تعداد نمی‌تواند بیشتر از موجودی (${toPersianDigits(String(maxAvailable))}) باشد.`,
        );
        return;
      }

      nextCount = maxAvailable;
      setDraft(toPersianDigits(String(nextCount)));
      setError(
        `تعداد نمی‌تواند بیشتر از موجودی (${toPersianDigits(String(maxAvailable))}) باشد.`,
      );
    } else {
      setError(null);
    }

    if (nextCount === safeCount) {
      setDraft(toPersianDigits(String(safeCount)));
      return;
    }

    setIsSubmitting(true);

    void (async () => {
      try {
        await new SetCartItemCountService(new HttpClient()).SetCount({
          CartItemId: item.CartItemId,
          ProductId: item.ProductId,
          ProviderId: item.ProviderId,
          ColorId: item.ColorId,
          SizeUnitId: item.SizeUnitId,
          CurrentCount: safeCount,
          NextCount: nextCount,
        });
        setError(null);
        router.refresh();
      } catch (submitError) {
        setDraft(toPersianDigits(String(safeCount)));
        setError(
          submitError instanceof Error
            ? submitError.message
            : "تغییر تعداد آیتم ناموفق بود.",
        );
        router.refresh();
      } finally {
        setIsSubmitting(false);
      }
    })();
  };

  return (
    <div className={`relative ${className}`}>
      <div
        dir="ltr"
        className="inline-flex h-11 items-stretch rounded-2xl border border-border bg-white text-foreground"
        onPointerDownCapture={(event) => {
          const target = event.target;
          if (!(target instanceof Element) || !target.closest("button")) {
            return;
          }

          const parsed = parseQuantity(draft);
          if (parsed != null && parsed > 0 && parsed !== safeCount) {
            event.preventDefault();
            event.stopPropagation();
            commitQuantity();
          }
        }}
      >
        <DecreaseCartItemButton
          cartItemId={item.CartItemId}
          count={safeCount}
          disabled={isSubmitting}
        />

        <input
          type="text"
          inputMode="numeric"
          aria-label="تعداد"
          disabled={isSubmitting}
          value={draft}
          onChange={(event) => {
            const parsed = parseQuantity(event.target.value);
            if (parsed == null) {
              setDraft("");
              setError(null);
              return;
            }

            if (maxAvailable != null && parsed > maxAvailable) {
              const limited = maxAvailable > 0 ? maxAvailable : safeCount;
              setDraft(toPersianDigits(String(limited)));
              setError(
                `تعداد نمی‌تواند بیشتر از موجودی (${toPersianDigits(String(maxAvailable))}) باشد.`,
              );
              return;
            }

            setDraft(toPersianDigits(String(parsed)));
            setError(null);
          }}
          onBlur={commitQuantity}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              event.currentTarget.blur();
            }
          }}
          className="h-full w-14 border-x border-border bg-transparent text-center text-sm font-bold outline-none disabled:opacity-50"
        />

        <IncreaseCartItemButton
          cartItemId={item.CartItemId}
          productId={item.ProductId}
          providerId={item.ProviderId}
          colorId={item.ColorId}
          sizeUnitId={item.SizeUnitId}
          count={safeCount}
          increaseDisabled={item.IncreaseDisabled}
          disabled={isSubmitting}
        />
      </div>

      {error ? (
        <p className="absolute top-full z-10 mt-1 w-44 rounded-lg bg-red-50 px-2 py-1 text-[11px] text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default CartItemQuantityControls;
