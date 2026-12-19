"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { ClearCartService } from "@/Application/Carts/Services/ClearCartService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

export type ClearCartButtonProps = {
  disabled?: boolean;
  label?: string;
  className?: string;
};

const ClearCartButton = ({
  disabled = false,
  label = "خالی کردن سبد",
  className = "",
}: ClearCartButtonProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isDisabled = disabled || isSubmitting;

  return (
    <div className={`inline-flex flex-col items-end gap-1 ${className}`}>
      <button
        type="button"
        disabled={isDisabled}
        onClick={() => {
          if (isDisabled) {
            return;
          }

          setIsSubmitting(true);
          setError(null);

          void (async () => {
            try {
              await new ClearCartService(new HttpClient()).Clear();
              router.refresh();
            } catch (submitError) {
              const message =
                submitError instanceof Error ? submitError.message : "";
              if (message.includes("یافت نشد") || message.includes("فعال")) {
                router.refresh();
                return;
              }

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
