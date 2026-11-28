"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Printer, X } from "lucide-react";
import { GetImageFromNextService } from "@/Application/IO/Services/GetImageFromNextService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import ImageHandler from "@/Presentation/components/ImageHandler";

type BarcodePreviewModalProps = {
  isOpen: boolean;
  barcodeFileId: number | null;
  productName: string;
  onClose: () => void;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function blobToDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("خواندن تصویر بارکد ناموفق بود."));
    reader.readAsDataURL(blob);
  });
}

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

  const handlePrintPdf = async () => {
    setIsBusy(true);
    setFeedback(null);

    let objectUrl: string | null = null;

    try {
      const image = await loadBarcodeBlob();
      objectUrl = image.Url;
      const dataUrl = await blobToDataUrl(image.Blob);
      const safeName = productName.trim() || "barcode";
      const title = escapeHtml(safeName);
      const printWindow = window.open("", "_blank");

      if (!printWindow) {
        setFeedback(
          "پنجره چاپ مسدود شد. لطفاً اجازه پاپ‌آپ را فعال کنید و دوباره تلاش کنید.",
        );
        return;
      }

      printWindow.opener = null;
      printWindow.document.write(`<!doctype html>
<html lang="fa" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <title>${title} - بارکد</title>
    <style>
      @page {
        size: A5 portrait;
        margin: 12mm;
      }
      * { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        min-height: 100%;
        background: #fff;
        color: #111;
        font-family: Tahoma, "Segoe UI", sans-serif;
      }
      body {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .sheet {
        width: 100%;
        max-width: 124mm;
        min-height: 186mm;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 18px;
        text-align: center;
        padding: 8mm;
      }
      h1 {
        margin: 0;
        font-size: 16px;
        font-weight: 700;
        line-height: 1.5;
      }
      .barcode {
        width: 100%;
        max-width: 110mm;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 8px;
        background: #fff;
      }
      img {
        display: block;
        width: 100%;
        height: auto;
        object-fit: contain;
      }
      .hint {
        margin: 0;
        font-size: 11px;
        color: #666;
      }
      @media print {
        .hint { display: none; }
        .barcode { border: none; padding: 0; }
      }
    </style>
  </head>
  <body>
    <div class="sheet">
      <h1>${title}</h1>
      <div class="barcode">
        <img src="${dataUrl}" alt="بارکد ${title}" />
      </div>
      <p class="hint">برای ذخیره PDF، در پنجره چاپ گزینه «Save as PDF» را انتخاب کنید.</p>
    </div>
    <script>
      const img = document.querySelector("img");
      const printWhenReady = () => {
        window.focus();
        window.print();
      };
      if (img && img.complete) {
        printWhenReady();
      } else if (img) {
        img.onload = printWhenReady;
        img.onerror = printWhenReady;
      } else {
        printWhenReady();
      }
    </script>
  </body>
</html>`);
      printWindow.document.close();
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : "چاپ یا دانلود PDF بارکد ناموفق بود.",
      );
    } finally {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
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
            <p className="panel-entity-subtitle">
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
              void handlePrintPdf();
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
