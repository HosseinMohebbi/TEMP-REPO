"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ConfirmOutboundService } from "@/Application/Stocks/Services/ConfirmOutboundService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import ShowResultMessage from "@/Presentation/Panel/ui/ShowResultMessage";

type SubmitReceiptButtonProps = {
  stockOutboundId: number | null;
  disabled?: boolean;
};

const SubmitReceiptButton = ({
  stockOutboundId,
  disabled = false,
}: SubmitReceiptButtonProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canSubmit =
    !disabled &&
    stockOutboundId != null &&
    Number.isFinite(stockOutboundId) &&
    stockOutboundId > 0;

  const handleConfirm = async () => {
    if (!canSubmit || stockOutboundId == null) {
      setError("ابتدا حداقل یک قلم اسکن‌شده ثبت کنید.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const result = await new ConfirmOutboundService(new HttpClient()).Confirm({
        StockOutboundId: stockOutboundId,
      });
      setSuccessMessage(result.Message);
      router.refresh();
    } catch (confirmError) {
      setError(
        confirmError instanceof Error
          ? confirmError.message
          : "تأیید خروج انبار ناموفق بود.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successMessage) {
    return (
      <ShowResultMessage
        title="تأیید شد"
        message={successMessage}
        backHref="/panel/stockoutbound"
        backLabel="بازگشت به لیست خروج انبار"
      />
    );
  }

  return (
    <div className="mt-4 flex flex-col items-end gap-2">
      <button
        type="button"
        disabled={!canSubmit || isSubmitting}
        onClick={() => {
          void handleConfirm();
        }}
        className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[#92B4B1] px-5 text-sm font-bold text-white transition-colors hover:bg-[#7fa19e] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "در حال ارسال..." : "تأیید و ارسال برای مدیر انبار"}
      </button>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
    </div>
  );
};

export default SubmitReceiptButton;
