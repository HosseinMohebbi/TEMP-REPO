"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

type GroupRegistrationNoticeModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function GroupRegistrationNoticeModal({
  isOpen,
  onClose,
}: GroupRegistrationNoticeModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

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

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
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
        aria-label="اطلاعیه ثبت‌نام گروه‌های مردمی"
        tabIndex={-1}
        className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl outline-none sm:p-6"
      >
        <div className="mb-6 flex items-start justify-between gap-3">
          <h2 className="text-base font-bold text-foreground sm:text-lg">
            اطلاعیه ثبت‌نام گروه‌های مردمی
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface text-muted transition-colors hover:bg-border hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-4" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <p className="mb-8 text-center text-sm leading-8 text-foreground/80 sm:text-base">
          در حال حاضر امکان ثبت نام گروه‌های مردمی در این سامانه وجود ندارد. برای
          استفاده از خدمات این سامانه می‌توانید در سایت بنیاد برکت ثبت نام نمایید.
        </p>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}
