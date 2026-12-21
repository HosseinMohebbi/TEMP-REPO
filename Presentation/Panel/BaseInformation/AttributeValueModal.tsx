"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import {
  MainColorOptions,
  type BaseInformationFieldId,
} from "@/Application/Attributes/Constants/BaseInformationFields";
import type { ProductSubCategoryItemDTO } from "@/Application/Attributes/Services/ProductSubCategoriesService";
import type { ProductMainCategoryItemDTO } from "@/Application/Products/Services/ProductMainCategoriesService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { ImageUploadField } from "@/Presentation/components/io";

export type AttributeValueFormState = {
  Name: string;
  Code: string;
  MainColor: string;
  ProductCategoryId: string;
  SubCategoryId: string;
  ImageFileId: string;
};

type AttributeValueModalProps = {
  isOpen: boolean;
  mode: "create" | "edit";
  fieldId: BaseInformationFieldId;
  fieldLabel: string;
  initialValues: AttributeValueFormState;
  categories: ProductMainCategoryItemDTO[];
  subCategories: ProductSubCategoryItemDTO[];
  lockedCategoryId?: string;
  lockedSubCategoryId?: string;
  onClose: () => void;
  onSubmit: (values: AttributeValueFormState) => Promise<string | null>;
};

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-white";

const emptyForm: AttributeValueFormState = {
  Name: "",
  Code: "",
  MainColor: "",
  ProductCategoryId: "",
  SubCategoryId: "",
  ImageFileId: "0",
};

export function AttributeValueModal({
  isOpen,
  mode,
  fieldId,
  fieldLabel,
  initialValues,
  categories,
  subCategories,
  lockedCategoryId,
  lockedSubCategoryId,
  onClose,
  onSubmit,
}: AttributeValueModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<AttributeValueFormState>(emptyForm);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const needsCodeField =
    fieldId === "product-maincategories" ||
    fieldId === "product-subcategories";

  const needsImageField =
    fieldId === "product-maincategories" ||
    fieldId === "product-subcategories";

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
      setValues(emptyForm);
      setFeedback(null);
      setIsSubmitting(false);
      return;
    }

    setValues({
      ...initialValues,
      ProductCategoryId:
        lockedCategoryId || initialValues.ProductCategoryId || "",
      SubCategoryId: lockedSubCategoryId || initialValues.SubCategoryId || "",
      ImageFileId: initialValues.ImageFileId || "0",
    });
    setFeedback(null);
    setIsSubmitting(false);
  }, [isOpen, initialValues, lockedCategoryId, lockedSubCategoryId]);

  if (!isOpen) {
    return null;
  }

  const title =
    mode === "create"
      ? `تعریف مقدار جدید – ${fieldLabel}`
      : `ویرایش مقدار – ${fieldLabel}`;

  const handleSubmit = async () => {
    if (!values.Name.trim()) {
      setFeedback("عنوان مقدار الزامی است.");
      return;
    }

    if (fieldId === "product-colors" && !values.MainColor) {
      setFeedback("انتخاب رنگ اصلی الزامی است.");
      return;
    }

    if (needsCodeField && values.Code.trim().length !== 2) {
      setFeedback(
        fieldId === "product-maincategories"
          ? "کد دسته اصلی باید دقیقاً ۲ کاراکتر باشد."
          : "کد زیردسته باید دقیقاً ۲ کاراکتر باشد.",
      );
      return;
    }

    if (
      fieldId === "product-subcategories" &&
      !(lockedCategoryId || values.ProductCategoryId)
    ) {
      setFeedback("انتخاب دسته اصلی الزامی است.");
      return;
    }

    if (
      (fieldId === "product-brands" ||
        fieldId === "product-materials" ||
        fieldId === "product-types") &&
      !(lockedSubCategoryId || values.SubCategoryId)
    ) {
      setFeedback("انتخاب زیردسته الزامی است.");
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const errorMessage = await onSubmit({
      ...values,
      Name: values.Name.trim(),
      Code: values.Code.trim(),
      ProductCategoryId: lockedCategoryId || values.ProductCategoryId,
      SubCategoryId: lockedSubCategoryId || values.SubCategoryId,
      ImageFileId: values.ImageFileId.trim() || "0",
    });

    setIsSubmitting(false);

    if (errorMessage) {
      setFeedback(errorMessage);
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
            عنوان مقدار <span className="text-red-500">*</span>
            <input
              value={values.Name}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  Name: event.target.value,
                }))
              }
              className={fieldClassName}
              placeholder="عنوان مقدار را وارد کنید"
            />
          </label>

          {needsCodeField ? (
            <label className="block text-sm font-bold text-foreground">
              {fieldId === "product-maincategories"
                ? "کد دسته اصلی"
                : "کد زیردسته"}{" "}
              <span className="text-red-500">*</span>
              <input
                value={values.Code}
                maxLength={2}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    Code: event.target.value,
                  }))
                }
                className={fieldClassName}
                placeholder="مثلاً CL"
              />
            </label>
          ) : null}

          {fieldId === "product-colors" ? (
            <label className="block text-sm font-bold text-foreground">
              رنگ اصلی <span className="text-red-500">*</span>
              <select
                value={values.MainColor}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    MainColor: event.target.value,
                  }))
                }
                className={fieldClassName}
              >
                <option value="">انتخاب رنگ اصلی</option>
                {MainColorOptions.map((option) => (
                  <option key={option.Id} value={option.Id}>
                    {toPersianDigits(option.Label)}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {fieldId === "product-subcategories" ? (
            <label className="block text-sm font-bold text-foreground">
              دسته اصلی <span className="text-red-500">*</span>
              <select
                value={lockedCategoryId || values.ProductCategoryId}
                disabled={Boolean(lockedCategoryId)}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    ProductCategoryId: event.target.value,
                  }))
                }
                className={fieldClassName}
              >
                <option value="">انتخاب دسته اصلی</option>
                {categories.map((category) => (
                  <option key={category.Id} value={category.Id}>
                    {toPersianDigits(category.Name)}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {needsImageField ? (
            <ImageUploadField
              label={
                fieldId === "product-maincategories"
                  ? "تصویر دسته اصلی"
                  : "تصویر زیردسته"
              }
              value={
                Number(values.ImageFileId) > 0
                  ? Number(values.ImageFileId)
                  : null
              }
              onChange={(fileId) =>
                setValues((current) => ({
                  ...current,
                  ImageFileId: String(fileId ?? 0),
                }))
              }
              disabled={isSubmitting}
              helperText="در صورت نیاز، تصویر مربوط را آپلود کنید."
              required={true}
            />
          ) : null}

          {(fieldId === "product-brands" ||
            fieldId === "product-materials" ||
            fieldId === "product-types") &&
          !lockedSubCategoryId ? (
            <label className="block text-sm font-bold text-foreground">
              زیردسته <span className="text-red-500">*</span>
              <select
                value={values.SubCategoryId}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    SubCategoryId: event.target.value,
                  }))
                }
                className={fieldClassName}
              >
                <option value="">انتخاب زیردسته</option>
                {subCategories.map((item) => (
                  <option key={item.Id} value={item.Id}>
                    {toPersianDigits(item.Name)}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {feedback ? (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
              {feedback}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {mode === "create" ? "ثبت مقدار" : "ذخیره تغییرات"}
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
