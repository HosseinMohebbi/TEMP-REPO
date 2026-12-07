"use client";

import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { X } from "lucide-react";
import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import type { UpdateProductServiceInputDTO } from "@/Application/Product/DTOs/Input/UpdateProductServiceInputDTO";
import { UpdateProductService } from "@/Application/Product/Services/UpdateProductService";
import { GetAllProductsService } from "@/Application/Products/Services/GetAllProductsService";
import { GetProductService } from "@/Application/Products/Services/GetProductService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import Form from "@/Presentation/Panel/createnewproduct/Form";
import UploadContainer from "@/Presentation/Panel/createnewproduct/UploadContainer";
import InputField from "@/Presentation/Panel/ui/InputField";

type EditProductModalProps = {
  isOpen: boolean;
  productId: number | null;
  onClose: () => void;
  onUpdated: () => void;
};

const EMPTY_FORM: CreateProductFormData = {
  ProductName: "",
  MainCategoryId: "",
  SubCategoryId: "",
  SubCategoryName: "",
  AudienceGroup: "",
  ProductUnit: "",
  BrandId: "",
  BrandName: "",
  Type: "",
  MaterialId: "",
  Details: "",
  Description: "",
  ServiceCostCategoryId: "",
  images: {
    image1: "",
    image2: "",
    image3: "",
    image4: "",
  },
};

const IMAGE_SLOTS = ["image1", "image2", "image3", "image4"] as const;

function readScalar(value: CreateProductFormDataValue | undefined): string {
  if (value == null || typeof value === "boolean" || typeof value === "object") {
    return "";
  }

  return String(value).trim();
}

function readRequiredNumber(
  value: CreateProductFormDataValue | undefined,
): number {
  const raw = readScalar(value);
  const parsed = Number(raw);
  return raw && Number.isFinite(parsed) ? parsed : Number.NaN;
}

function readOptionalNumber(
  value: CreateProductFormDataValue | undefined,
): number | null {
  const raw = readScalar(value);
  if (!raw) {
    return null;
  }

  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : null;
}

function mapFormToUpdateInput(
  productId: number,
  formData: CreateProductFormData,
): UpdateProductServiceInputDTO {
  const imagesValue = formData.images;
  const images =
    imagesValue != null &&
    typeof imagesValue === "object" &&
    !Array.isArray(imagesValue)
      ? imagesValue
      : {};

  const imageItems: UpdateProductServiceInputDTO["ImageItems"] = [];
  for (const slot of IMAGE_SLOTS) {
    const id = Number(images[slot]);
    if (!Number.isFinite(id) || id <= 0) {
      continue;
    }
    imageItems.push({ Id: id, IsMain: imageItems.length === 0 });
  }

  const nameValue = formData.ProductName;
  const details = readScalar(formData.Details);
  const description = readScalar(formData.Description);
  const productUnit = readOptionalNumber(formData.ProductUnit);

  return {
    Id: productId,
    Name:
      typeof nameValue === "string" || typeof nameValue === "number"
        ? String(nameValue)
        : "",
    MainCategoryId: readRequiredNumber(formData.MainCategoryId),
    SubCategoryTypeId: readRequiredNumber(formData.SubCategoryTypeId),
    AudienceGroup: readRequiredNumber(
      formData.AudienceGroup,
    ) as ProductAudienceGroup,
    BrandId: readRequiredNumber(formData.BrandId),
    MaterialId: readOptionalNumber(formData.MaterialId),
    Details: details || null,
    Description: description || null,
    ServiceCostCategoryId: readRequiredNumber(formData.ServiceCostCategoryId),
    ProductUnit: productUnit as ProductUnit | null,
    ImageItems: imageItems,
  };
}

function buildImagesFormValue(
  images: Array<{ FileId: number; IsMain: boolean }>,
): Record<(typeof IMAGE_SLOTS)[number], number | ""> {
  const sorted = [...images].sort(
    (left, right) => Number(right.IsMain) - Number(left.IsMain),
  );

  return {
    image1: sorted[0]?.FileId ?? "",
    image2: sorted[1]?.FileId ?? "",
    image3: sorted[2]?.FileId ?? "",
    image4: sorted[3]?.FileId ?? "",
  };
}

export function EditProductModal({
  isOpen,
  productId,
  onClose,
  onUpdated,
}: EditProductModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<CreateProductFormData>(EMPTY_FORM);
  const [formKey, setFormKey] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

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
    if (!isOpen || productId == null) {
      setFormData(EMPTY_FORM);
      setFeedback(null);
      setIsSuccess(false);
      setIsSubmitting(false);
      setIsLoading(false);
      setFormKey((current) => current + 1);
      return;
    }

    let cancelled = false;

    const loadProduct = async () => {
      setIsLoading(true);
      setFeedback(null);
      setIsSuccess(false);
      setIsSubmitting(false);

      try {
        const http = new HttpClient();
        const [listResult, detail] = await Promise.all([
          new GetAllProductsService(http).GetAll({
            AdminList: true,
            ProductId: productId,
            Page: 1,
            PageSize: 1,
          }),
          new GetProductService(http).GetById(productId),
        ]);

        if (cancelled) {
          return;
        }

        const listItem = listResult.Items[0] ?? null;
        const category = detail.Categories[0] ?? null;
        const mainCategoryId =
          listItem?.MainCategory?.Id ?? category?.Id ?? "";
        const subCategoryId =
          listItem?.SubCategory?.Id ?? category?.SubCategory?.Id ?? "";
        const subCategoryName =
          listItem?.SubCategory?.Name ?? category?.SubCategory?.Name ?? "";
        const brandId = listItem?.ProductBrand?.Id ?? "";
        const brandName = listItem?.ProductBrand?.Name ?? "";

        setFormData({
          ProductName: detail.ProductName || listItem?.ProductName || "",
          MainCategoryId: mainCategoryId,
          SubCategoryId: subCategoryId,
          SubCategoryName: subCategoryName,
          AudienceGroup: listItem?.AudienceGroup ?? "",
          ProductUnit: listItem?.ProductUnit ?? "",
          BrandId: brandId,
          BrandName: brandName,
          Type: listItem?.Type ?? "",
          MaterialId: detail.Material?.Id ?? "",
          Details: "",
          Description: detail.ProductDescription ?? "",
          ServiceCostCategoryId: detail.ServiceCostCategory?.Id ?? "",
          images: buildImagesFormValue(detail.Images),
        });
        setFormKey((current) => current + 1);
      } catch (loadError) {
        if (!cancelled) {
          setFormData(EMPTY_FORM);
          setFeedback(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری اطلاعات کالا ناموفق بود.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadProduct();

    return () => {
      cancelled = true;
    };
  }, [isOpen, productId]);

  if (!isOpen || productId == null) {
    return null;
  }

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setFeedback(null);
    setIsSuccess(false);

    const result = await new UpdateProductService(new HttpClient()).Update(
      mapFormToUpdateInput(productId, formData),
    );

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    setFeedback(result.Message);
    setIsSuccess(true);
    onUpdated();
    window.setTimeout(() => {
      onClose();
    }, 800);
  };

  const setFormDataSafe: Dispatch<SetStateAction<CreateProductFormData>> = (
    action,
  ) => {
    setFormData(action);
    if (feedback && !isSuccess) {
      setFeedback(null);
    }
  };

  return (
    <div className="fixed inset-0 z-100 flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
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
        aria-label="ویرایش کالا"
        tabIndex={-1}
        className="relative z-10 flex h-dvh w-full max-w-full flex-col overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[92dvh] sm:max-w-5xl sm:rounded-2xl sm:p-6"
      >
        <div className="mb-4 flex shrink-0 items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">ویرایش کالا</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        {isLoading ? (
          <p className="py-10 text-center text-sm text-muted">
            در حال بارگذاری اطلاعات کالا...
          </p>
        ) : (
          <form
            className="flex min-h-0 flex-1 flex-col gap-5"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void handleSubmit();
            }}
          >
            <div key={formKey} className="flex flex-col gap-5">
              <InputField
                label="نام کالا"
                name="ProductName"
                placeholder="نام کالا"
                state={formData}
                setter={setFormDataSafe}
                required
                validationMessage="نام کالا را وارد کنید"
                validationFunction={(value) => String(value).trim().length > 0}
              />

              <Form formData={formData} setFormData={setFormDataSafe} />

              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-foreground">
                  تصاویر کالا
                </p>
                <UploadContainer
                  formData={formData}
                  setFormData={setFormDataSafe}
                />
              </div>
            </div>

            {feedback ? (
              <p
                className={`rounded-xl px-3 py-2 text-sm ${
                  isSuccess
                    ? "bg-brand-soft text-brand"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {feedback}
              </p>
            ) : null}

            <div className="mt-auto flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
              >
                انصراف
              </button>
              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
