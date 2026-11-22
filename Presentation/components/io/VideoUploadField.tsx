"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Trash2, Video } from "lucide-react";
import { FileIOService } from "@/Application/IO/Services/FileIOService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type VideoUploadFieldProps = {
  value: number | null;
  onChange: (fileId: number | null) => void;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  accept?: string;
  helperText?: string;
  /** When true, removing also deletes the file from the server. */
  deleteOnRemove?: boolean;
};

export function VideoUploadField({
  value,
  onChange,
  label = "ویدیو",
  required = false,
  disabled = false,
  accept = "video/*",
  helperText,
  deleteOnRemove = false,
}: VideoUploadFieldProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!value || value <= 0) {
      setPreviewUrl(null);
      return;
    }

    setPreviewUrl(new FileIOService().GetUrl("video", value));
  }, [value]);

  const handleSelect = async (file: File | null) => {
    if (!file) {
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const service = new FileIOService();
      const uploaded = await service.Upload("video", file);
      setFileName(uploaded.Name);
      setPreviewUrl(service.GetUrl("video", uploaded.Id));
      onChange(uploaded.Id);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "آپلود ویدیو ناموفق بود.",
      );
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const handleRemove = async () => {
    if (!value || !deleteOnRemove) {
      onChange(null);
      setPreviewUrl(null);
      setFileName(null);
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      await new FileIOService().Delete("video", value);
      onChange(null);
      setPreviewUrl(null);
      setFileName(null);
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "حذف ویدیو ناموفق بود.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-foreground">
          {label}
          {required ? <span className="text-red-500"> *</span> : null}
        </p>
        {value ? (
          <span className="text-xs text-muted">
            شناسه: {toPersianDigits(value)}
          </span>
        ) : null}
      </div>

      <div className="rounded-2xl border border-dashed border-border bg-surface p-3">
        {previewUrl ? (
          <div className="space-y-3">
            <video
              src={previewUrl}
              controls
              className="mx-auto max-h-56 w-full rounded-xl bg-black object-contain"
            >
              مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
            </video>
            {fileName ? (
              <p className="truncate text-xs text-muted">
                {toPersianDigits(fileName)}
              </p>
            ) : null}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={disabled || isUploading}
                onClick={() => inputRef.current?.click()}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-brand bg-white px-3 py-2 text-xs font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
              >
                تعویض ویدیو
              </button>
              <button
                type="button"
                disabled={disabled || isUploading}
                onClick={() => {
                  void handleRemove();
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Trash2 className="size-3.5" aria-hidden strokeWidth={1.8} />
                حذف
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={disabled || isUploading}
            onClick={() => inputRef.current?.click()}
            className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl px-3 py-8 text-sm text-muted transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Video className="size-6 text-brand" aria-hidden strokeWidth={1.8} />
            <span>{isUploading ? "در حال آپلود..." : "انتخاب و آپلود ویدیو"}</span>
          </button>
        )}
      </div>

      <input
        id={inputId}
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        disabled={disabled || isUploading}
        onChange={(event) => {
          void handleSelect(event.target.files?.[0] ?? null);
        }}
      />

      {helperText ? <p className="text-xs text-muted">{helperText}</p> : null}
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
