"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

type ServiceTariffHistoryModalProps = {
  isOpen: boolean;
  tariffName: string;
  onClose: () => void;
};

export function ServiceTariffHistoryModal({
  isOpen,
  tariffName,
  onClose,
}: ServiceTariffHistoryModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const title = tariffName
    ? `سوابق تغییرات تعرفه ${tariffName}`
    : "سوابق تغییرات تعرفه";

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
        className="relative z-10 flex h-[100dvh] w-full max-w-full flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-base font-bold text-foreground sm:text-lg">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-4" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border">
          <div className="overflow-x-auto">
            <table className="min-w-[36rem] w-full text-sm">
              <thead className="bg-brand-soft text-brand">
                <tr className="border-b border-border">
                  <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                    تاریخ
                  </th>
                  <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                    نام تعرفه
                  </th>
                  <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                    هزینه خدمات به ازای هر قلم
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-10 text-center text-muted"
                  >
                    سوابق تغییرات به‌زودی از طریق سرویس لاگ‌ها نمایش داده می‌شود.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
