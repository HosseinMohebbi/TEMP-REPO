"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

type StoragePositionFormModalProps = {
  isOpen: boolean;
  mode: "create" | "edit";
  initialName?: string;
  onClose: () => void;
  onSubmit: (name: string) => Promise<string | null>;
};

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-white";

export function StoragePositionFormModal({
  isOpen,
  mode,
  initialName = "",
  onClose,
  onSubmit,
}: StoragePositionFormModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const title =
    mode === "create" ? "افزودن موقعیت جدید" : "ویرایش موقعیت انبارش";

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

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setName(initialName);
    setFeedback(null);
    setIsSuccess(false);
    setIsSubmitting(false);
  }, [isOpen, initialName]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async () => {
    if (!name.trim()) {
      setIsSuccess(false);
      setFeedback("نام موقعیت انبارش الزامی است.");
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    setIsSuccess(false);

    const errorMessage = await onSubmit(name.trim());
    setIsSubmitting(false);

    if (errorMessage) {
      setFeedback(errorMessage);
      return;
    }

    setIsSuccess(true);
    setFeedback(
      mode === "create"
        ? "موقعیت انبارش با موفقیت ثبت شد."
        : "موقعیت انبارش با موفقیت به‌روزرسانی شد.",
    );

    window.setTimeout(() => {
      onClose();
    }, 700);
  };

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
        aria-label={title}
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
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

        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit();
          }}
        >
          <label className="block text-sm font-bold text-foreground">
            نام موقعیت انبارش <span className="text-red-500">*</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={fieldClassName}
            />
          </label>

          {feedback ? (
            <p
              className={`rounded-xl px-3 py-2 text-sm leading-6 ${
                isSuccess
                  ? "bg-brand-soft text-brand"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {feedback}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:items-center sm:justify-start">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {mode === "create" ? "ثبت" : "ذخیره"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-brand bg-white px-5 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft sm:w-auto"
            >
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
