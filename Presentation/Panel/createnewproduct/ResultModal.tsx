"use client";

import { useEffect, useRef } from "react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ImageHandler from "@/Presentation/components/ImageHandler";

type ResultModalProps = {
  productCode: string | null;
  barcodeFileId: number | null;
  productName?: string;
  onExit: () => void;
};

const ResultModal = ({
  productCode,
  barcodeFileId,
  productName = "",
  onExit,
}: ResultModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopImmediatePropagation();
        onExit();
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [onExit]);

  return (
    <div className="fixed inset-0 z-[110] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[2px]"
        aria-label="بستن"
        onClick={onExit}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="نتیجه ثبت کالا"
        tabIndex={-1}
        className="relative z-10 flex h-[100dvh] w-full max-w-full flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-7"
              aria-hidden
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <div className="flex flex-col gap-1.5">
            <p className="text-lg font-bold text-foreground">
              محصول با موفقیت ثبت شد
            </p>
            <p className="text-sm text-muted">
              کد کالا و بارکد تولیدشده توسط سیستم را ذخیره کنید.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-xl border border-border bg-surface px-4 py-3 text-center">
            <p className="text-xs font-medium text-muted">کد کالا</p>
            <p className="mt-1 text-base font-bold tracking-wide text-foreground">
              {productCode
                ? toPersianDigits(productCode)
                : "—"}
            </p>
          </div>

          {barcodeFileId != null && barcodeFileId > 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-surface p-6">
              <p className="text-xs font-medium text-muted">بارکد کالا</p>
              <ImageHandler
                fileId={barcodeFileId}
                alt={productName ? `بارکد ${productName}` : "بارکد کالا"}
                width={320}
                height={120}
                className="h-auto max-h-40 w-full max-w-xs object-contain"
                unoptimized
              />
            </div>
          ) : (
            <p className="rounded-xl bg-brand-soft px-3 py-2 text-center text-sm text-brand">
              تصویر بارکد در پاسخ سرور موجود نبود.
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-brand px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            خروج
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultModal;
