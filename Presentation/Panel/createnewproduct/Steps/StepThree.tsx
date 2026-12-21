"use client";

import { useEffect, useMemo, type Dispatch, type SetStateAction } from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import InputField from "@/Presentation/Panel/ui/InputField";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";
import StepTitleBox from "../StepTitleBox";

type StepThreeProps = {
  formData: CreateProductFormData;
  setFormData: Dispatch<SetStateAction<CreateProductFormData>>;
  showErrors?: boolean;
};

const getScalar = (value: CreateProductFormData[string] | undefined): string => {
  if (value == null || typeof value === "object") {
    return "";
  }
  return String(value).trim();
};

export function buildSuggestedProductName(
  formData: CreateProductFormData,
): string {
  return [
    getScalar(formData.SubCategoryName),
    getScalar(formData.BrandName),
    getScalar(formData.SubCategoryTypeName),
  ]
    .filter(Boolean)
    .join(" ");
}

const validateName = (value: string | number) =>
  String(value).trim().length > 0;

const StepThree = ({
  formData,
  setFormData,
  showErrors = false,
}: StepThreeProps) => {
  const suggestedName = useMemo(
    () => buildSuggestedProductName(formData),
    [formData],
  );

  useEffect(() => {
    if (!suggestedName) {
      return;
    }

    setFormData((prev) => {
      const currentName = getScalar(prev.ProductName);
      if (currentName) {
        return prev;
      }

      return {
        ...prev,
        ProductName: suggestedName,
      };
    });
  }, [suggestedName, setFormData]);

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <StepTitleBox
        title="نام‌گذاری کالا"
        description="نام پیشنهادی بر اساس زیرگروه، برند و نوع ساخته شده است. می‌توانید همان را بپذیرید یا نام دلخواه خود را وارد کنید."
        icon={<CartIcon className="size-5" />}
      />

      <div className="flex max-w-xl flex-col gap-4">
        {suggestedName ? (
          <div className="rounded-xl border border-border bg-surface px-4 py-3">
            <p className="text-xs font-medium text-muted">نام پیشنهادی</p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {suggestedName}
            </p>
            <button
              type="button"
              onClick={() => {
                setFormData((prev) => ({
                  ...prev,
                  ProductName: suggestedName,
                }));
              }}
              className="mt-3 inline-flex cursor-pointer items-center justify-center rounded-full border border-brand bg-white px-4 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-soft"
            >
              استفاده از نام پیشنهادی
            </button>
          </div>
        ) : null}

        <InputField
          label="نام کالا"
          name="ProductName"
          placeholder="نام کالا"
          state={formData}
          setter={setFormData}
          required
          showError={showErrors}
          validationMessage="نام کالا را وارد کنید"
          validationFunction={validateName}
        />
      </div>
    </div>
  );
};

export default StepThree;
