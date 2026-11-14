"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { CreateStockService } from "@/Application/Stocks/Services/CreateStockService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type CreateStockModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
};

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-white";

export function CreateStockModal({
  isOpen,
  onClose,
  onCreated,
}: CreateStockModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setName("");
      setAddress("");
      setFeedback(null);
      setIsSuccess(false);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async () => {
    if (!name.trim() || !address.trim()) {
      setIsSuccess(false);
      setFeedback("لطفاً همه فیلدهای الزامی را تکمیل کنید.");
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    setIsSuccess(false);

    const result = await new CreateStockService(new HttpClient()).Create({
      Name: name.trim(),
      Address: address.trim(),
    });

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    setIsSuccess(true);
    setFeedback(result.Message);
    onCreated();

    window.setTimeout(() => {
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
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
        aria-label="تعریف انبار"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">تعریف انبار</h2>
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
            نام انبار <span className="text-red-500">*</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={fieldClassName}
            />
          </label>

          <label className="block text-sm font-bold text-foreground">
            آدرس <span className="text-red-500">*</span>
            <textarea
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              rows={3}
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
              ثبت انبار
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
