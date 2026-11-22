"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type ApproveProductConfirmModalProps = {
  isOpen: boolean;
  productName: string;
  realPrice: number | null;
  ourPrice: number | null;
  isSubmitting?: boolean;
  feedback?: string | null;
  onClose: () => void;
  onConfirm: () => void;
};

export function ApproveProductConfirmModal({
  isOpen,
  productName,
  realPrice,
  ourPrice,
  isSubmitting = false,
  feedback = null,
  onClose,
  onConfirm,
}: ApproveProductConfirmModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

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
    <div className="fixed inset-0 z-[110] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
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
        aria-label="تأیید و انتشار کالا"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-md sm:rounded-2xl sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">
            تأیید و انتشار کالا
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <p className="text-sm leading-7 text-muted">
          آیا از تأیید و انتشار کالای «{toPersianDigits(productName)}» مطمئن
          هستید؟ پس از تأیید، کالا در سامانه منتشر می‌شود.
        </p>

        <div className="mt-3 space-y-1 rounded-xl bg-surface px-3 py-2 text-sm text-foreground">
          <p>
            ارزش کالا:{" "}
            {realPrice != null ? toPersianDigits(realPrice) : "—"} تومان
          </p>
          <p>
            قیمت عرضه:{" "}
            {ourPrice != null ? toPersianDigits(ourPrice) : "—"} تومان
          </p>
        </div>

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
            className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            تأیید نهایی انتشار
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-brand bg-white px-5 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft sm:w-auto"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
