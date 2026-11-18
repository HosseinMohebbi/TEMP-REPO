"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Printer, X } from "lucide-react";
import { GetImageFromNextService } from "@/Application/IO/Services/GetImageFromNextService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import ImageHandler from "@/presentation/components/ImageHandler";

type BarcodePreviewModalProps = {
  isOpen: boolean;
  barcodeFileId: number | null;
  productName: string;
  onClose: () => void;
};

export function BarcodePreviewModal({
  isOpen,
  barcodeFileId,
  productName,
  onClose,
}: BarcodePreviewModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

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
      setFeedback(null);
      setIsBusy(false);
    }
  }, [isOpen]);

  if (!isOpen || barcodeFileId == null) {
    return null;
  }

  const loadBarcodeBlob = async () => {
    const result = await new GetImageFromNextService(new HttpClient()).Get({
      FileId: barcodeFileId,
    });

    if (!result.Success || !result.data?.Blob || !result.data.Url) {
      throw new Error(result.Message || "دریافت تصویر بارکد ناموفق بود.");
    }

    return result.data;
  };

  const handleDownloadPdf = async () => {
    setIsBusy(true);
    setFeedback(null);

    try {
      const image = await loadBarcodeBlob();
      const safeName = productName.trim() || "barcode";
      const printWindow = window.open("", "_blank", "noopener,noreferrer");

      if (!printWindow) {
        const link = document.createElement("a");
        link.href = image.Url;
        link.download = `${safeName}-barcode.png`;
        link.click();
        URL.revokeObjectURL(image.Url);
        setFeedback("پنجره چاپ مسدود شد؛ تصویر بارکد دانلود شد.");
        return;
      }

      printWindow.document.write(`<!doctype html>
<html lang="fa" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <title>${safeName} - بارکد</title>
    <style>
      @page { margin: 16mm; }
      body {
        margin: 0;
        font-family: Tahoma, sans-serif;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        gap: 16px;
      }
      h1 { font-size: 16px; margin: 0; }
      img { max-width: 100%; height: auto; }
    </style>
  </head>
  <body>
    <h1>${safeName}</h1>
    <img src="${image.Url}" alt="بارکد ${safeName}" />
    <script>
      const img = document.querySelector("img");
      const printWhenReady = () => {
        window.focus();
        window.print();
      };
      if (img.complete) {
        printWhenReady();
      } else {
        img.onload = printWhenReady;
        img.onerror = printWhenReady;
      }
    </script>
  </body>
</html>`);
      printWindow.document.close();
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : "چاپ یا دانلود بارکد ناموفق بود.",
      );
    } finally {
      setIsBusy(false);
    }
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
        aria-label="پیش‌نمایش بارکد"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-foreground">
              پیش‌نمایش بارکد
            </h2>
            <p className="mt-1 text-sm text-muted">
              {toPersianDigits(productName)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <div className="flex items-center justify-center rounded-2xl border border-border bg-surface p-6">
          <ImageHandler
            fileId={barcodeFileId}
            alt={`بارکد ${productName}`}
            width={320}
            height={120}
            className="h-auto max-h-40 w-full max-w-xs object-contain"
            unoptimized
          />
        </div>

        {feedback ? (
          <p className="mt-3 rounded-xl bg-brand-soft px-3 py-2 text-sm text-brand">
            {feedback}
          </p>
        ) : null}

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-start">
          <button
            type="button"
            disabled={isBusy}
            onClick={() => {
              void handleDownloadPdf();
            }}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            <Printer className="size-4" aria-hidden strokeWidth={1.8} />
            چاپ / دانلود PDF
          </button>
          <button
            type="button"
            disabled={isBusy}
            onClick={() => {
              void (async () => {
                setIsBusy(true);
                setFeedback(null);
                try {
                  const image = await loadBarcodeBlob();
                  const link = document.createElement("a");
                  link.href = image.Url;
                  link.download = `${productName.trim() || "barcode"}-barcode.png`;
                  link.click();
                  URL.revokeObjectURL(image.Url);
                } catch (error) {
                  setFeedback(
                    error instanceof Error
                      ? error.message
                      : "دانلود بارکد ناموفق بود.",
                  );
                } finally {
                  setIsBusy(false);
                }
              })();
            }}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand bg-white px-5 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            <Download className="size-4" aria-hidden strokeWidth={1.8} />
            دانلود تصویر
          </button>
        </div>
      </div>
    </div>
  );
}
