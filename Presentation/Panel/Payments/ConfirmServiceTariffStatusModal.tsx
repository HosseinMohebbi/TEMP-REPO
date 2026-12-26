"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type ConfirmServiceTariffStatusModalProps = {
  isOpen: boolean;
  tariffName: string;
  nextIsActive: boolean;
  isSubmitting?: boolean;
  feedback?: string | null;
  onClose: () => void;
  onConfirm: () => void;
};

export function ConfirmServiceTariffStatusModal({
  isOpen,
  tariffName,
  nextIsActive,
  isSubmitting = false,
  feedback = null,
  onClose,
  onConfirm,
}: ConfirmServiceTariffStatusModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const title = nextIsActive ? "فعال‌سازی تعرفه" : "غیرفعال‌سازی تعرفه";
  const confirmLabel = nextIsActive ? "تأیید فعال‌سازی" : "تأیید غیرفعال‌سازی";
  const description = nextIsActive
    ? `آیا از فعال‌سازی تعرفه «${toPersianDigits(tariffName)}» مطمئن هستید؟`
    : `آیا از غیرفعال‌سازی تعرفه «${toPersianDigits(tariffName)}» مطمئن هستید؟`;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopImmediatePropagation();
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-110 flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[2px]"
        aria-label="بستن"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="relative z-10 h-dvh w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-md sm:rounded-2xl sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <p className="text-sm leading-7 text-muted">{description}</p>

        {feedback ? (
          <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {feedback}
          </p>
        ) : null}

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-start">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onConfirm}
            className={`inline-flex w-full cursor-pointer items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto ${
              nextIsActive
                ? "bg-brand hover:bg-brand-dark"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {isSubmitting ? "در حال انجام..." : confirmLabel}
          </button>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-brand bg-white px-5 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
