"use client";

import {
  useId,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { uploadImageAction } from "@/app/Actions/UploadImageAction";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import ImageHandler from "@/Presentation/components/ImageHandler";
import { UploadIcon } from "@/Presentation/Svgs/UploadIcon";

type ImageUploadFieldProps = {
  name: string;
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  secondName?: string;
  disabled?: boolean;
  accept?: string;
};

const isNestedRecord = (
  value: CreateProductFormDataValue | undefined,
): value is Record<string, string | number | number[]> =>
  value != null && typeof value === "object" && !Array.isArray(value);

const getFieldValue = (
  state: CreateProductFormData,
  name: string,
  secondName?: string,
): string | number => {
  const raw = state[name];

  if (secondName) {
    if (isNestedRecord(raw)) {
      const nested = raw[secondName];
      return typeof nested === "string" || typeof nested === "number"
        ? nested
        : "";
    }

    return "";
  }

  if (typeof raw === "string" || typeof raw === "number") {
    return raw;
  }

  return "";
};

const setFieldValue = (
  setter: Dispatch<SetStateAction<CreateProductFormData>>,
  name: string,
  secondName: string | undefined,
  nextValue: string | number,
) => {
  setter((prev) => {
    if (secondName) {
      const existing = prev[name];
      const nested = isNestedRecord(existing) ? existing : {};

      return {
        ...prev,
        [name]: {
          ...nested,
          [secondName]: nextValue,
        },
      };
    }

    return {
      ...prev,
      [name]: nextValue,
    };
  });
};

const ImageUploadField = ({
  name,
  state,
  setter,
  secondName,
  disabled = false,
  accept = "image/*",
}: ImageUploadFieldProps) => {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const value = getFieldValue(state, name, secondName);
  const numericValue = typeof value === "number" ? value : Number(value);
  const hasValue = Number.isFinite(numericValue) && numericValue > 0;
  const hasPreview = Boolean(localPreviewUrl) || hasValue;

  const clearLocalPreview = () => {
    setLocalPreviewUrl((current) => {
      if (current) {
        URL.revokeObjectURL(current);
      }
      return null;
    });
  };

  const uploadFile = async (file: File | null) => {
    if (!file || disabled || isUploading) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("فقط فایل تصویری مجاز است.");
      return;
    }

    setIsUploading(true);
    setError(null);

    const nextLocalPreview = URL.createObjectURL(file);
    setLocalPreviewUrl((current) => {
      if (current) {
        URL.revokeObjectURL(current);
      }
      return nextLocalPreview;
    });

    try {
      const body = new FormData();
      body.append("file", file);

      const result = await uploadImageAction(body);

      if (!result.Success || !result.data?.Id) {
        clearLocalPreview();
        setFieldValue(setter, name, secondName, "");
        setError(result.Message);
        return;
      }

      clearLocalPreview();
      setFieldValue(setter, name, secondName, result.data.Id);
    } catch (uploadError) {
      clearLocalPreview();
      setFieldValue(setter, name, secondName, "");
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "آپلود تصویر ناموفق بود.",
      );
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const handleRemove = () => {
    if (disabled || isUploading) {
      return;
    }

    clearLocalPreview();
    setError(null);
    setFieldValue(setter, name, secondName, "");
  };

  return (
    <div className="flex flex-col gap-2">
      <div
        role="button"
        tabIndex={disabled || isUploading ? -1 : 0}
        aria-label="آپلود تصویر"
        aria-disabled={disabled || isUploading}
        onClick={() => {
          if (!disabled && !isUploading) {
            inputRef.current?.click();
          }
        }}
        onKeyDown={(event) => {
          if (
            (event.key === "Enter" || event.key === " ") &&
            !disabled &&
            !isUploading
          ) {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (!disabled && !isUploading) {
            setIsDragging(true);
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
          event.stopPropagation();
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setIsDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setIsDragging(false);
          void uploadFile(event.dataTransfer.files?.[0] ?? null);
        }}
        className={`relative flex h-75 w-50 shrink-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed p-4 text-sm transition-colors ${
          isDragging
            ? "border-brand bg-brand-soft"
            : "border-brand-muted/50 bg-brand-soft"
        } ${disabled || isUploading ? "cursor-not-allowed opacity-70" : "hover:border-brand"}`}
      >
        {hasPreview ? (
          <>
            {localPreviewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element -- local blob preview before upload finishes
              <img
                src={localPreviewUrl}
                alt="پیش‌نمایش تصویر"
                className="absolute inset-0 size-full object-cover"
              />
            ) : (
              <ImageHandler
                fileId={numericValue}
                alt="پیش‌نمایش تصویر"
                fill
                className="object-cover"
                sizes="200px"
              />
            )}
            <div className="absolute inset-0 bg-brand/40" />
            <div className="relative z-10 flex flex-col items-center gap-2 text-white">
              <UploadIcon className="size-8" />
              <span>{isUploading ? "در حال آپلود..." : "تعویض تصویر"}</span>
              {!isUploading ? (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleRemove();
                  }}
                  className="rounded-lg bg-white/90 px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-white"
                >
                  حذف
                </button>
              ) : null}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 text-brand">
            <UploadIcon className="size-8" />
            <span className="text-center font-medium">
              {isUploading ? "در حال آپلود..." : "آپلود تصویر"}
            </span>
            <span className="text-center text-xs text-brand-muted">
              کلیک یا رها کردن فایل
            </span>
          </div>
        )}
      </div>

      <input
        id={inputId}
        ref={inputRef}
        type="file"
        name={secondName ? `${name}.${secondName}` : name}
        accept={accept}
        className="hidden"
        disabled={disabled || isUploading}
        onChange={(event) => {
          void uploadFile(event.target.files?.[0] ?? null);
        }}
      />

      {error ? <p className="max-w-50 text-xs text-red-600">{error}</p> : null}
    </div>
  );
};

export default ImageUploadField;
