"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ApproveOutboundService } from "@/Application/Stocks/Services/ApproveOutboundService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

const DEFAULT_CLASS_NAME =
  "inline-flex h-10 items-center justify-center rounded-xl border border-brand bg-[#076159] px-4 text-sm font-bold text-white transition-colors hover:border-brand-dark hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60";

type ApproveButtonProps = {
  orderId: number;
  className?: string;
  label?: string;
  disabled?: boolean;
};

const ApproveButton = ({
  orderId,
  className,
  label = "تأیید نهایی خروج",
  disabled = false,
}: ApproveButtonProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = !disabled && Number.isFinite(orderId) && orderId > 0;

  const resolvedClassName = className?.trim()
    ? `${DEFAULT_CLASS_NAME} ${className.trim()}`
    : DEFAULT_CLASS_NAME;

  const handleApprove = async () => {
    if (!canSubmit) {
      setError("شناسه سفارش نامعتبر است.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await new ApproveOutboundService(new HttpClient()).Approve({
        OrderId: orderId,
      });
      router.push(
        `/panel/stockoutboundmanaging/order/${orderId}?success=1`,
      );
    } catch (approveError) {
      setError(
        approveError instanceof Error
          ? approveError.message
          : "تأیید نهایی خروج انبار ناموفق بود.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        type="button"
        disabled={!canSubmit || isSubmitting}
        onClick={() => {
          void handleApprove();
        }}
        className={resolvedClassName}
      >
        {isSubmitting ? "در حال تأیید..." : label}
      </button>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
    </div>
  );
};

export default ApproveButton;
