"use client";

import { useState } from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { CreateProductService } from "@/Application/Product/Services/CreateProductService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import NavigationButton from "./NavigationButton";
import ResultModal from "./ResultModal";
import StepIndicator from "./StepIndicator";
import StepOne from "./Steps/StepOne";
import StepThree, { buildSuggestedProductName } from "./Steps/StepThree";
import StepTwo from "./Steps/StepTwo";

const stepOneRequiredFields = [
  "MainCategoryId",
  "SubCategoryId",
  "AudienceGroup",
  "ProductUnit",
  "BrandId",
  "SubCategoryTypeId",
  "Model",
  "MaterialId",
  "Details",
  "Description",
  "ServiceCostCategoryId",
] as const;

const isBlankField = (value: CreateProductFormData[string] | undefined) => {
  if (value == null || typeof value === "object" || typeof value === "boolean") {
    return true;
  }

  return String(value).trim() === "";
};

const isStepOneComplete = (formData: CreateProductFormData) =>
  stepOneRequiredFields.every((field) => !isBlankField(formData[field]));

const hasUploadedImage = (formData: CreateProductFormData) => {
  const images = formData.images;
  if (images == null || typeof images !== "object" || Array.isArray(images)) {
    return false;
  }

  return ["image1", "image2", "image3", "image4"].some((slot) => {
    const id = Number(images[slot]);
    return Number.isFinite(id) && id > 0;
  });
};

const isProductNameFilled = (formData: CreateProductFormData) =>
  !isBlankField(formData.ProductName);

const initialCreateProductFormData: CreateProductFormData = {
  ProductName: "",
  MainCategoryId: "",
  SubCategoryId: "",
  SubCategoryName: "",
  SubCategoryTypeId: "",
  SubCategoryTypeName: "",
  AudienceGroup: "",
  ProductUnit: "",
  BrandId: "",
  BrandName: "",
  Model: "",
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

const Main = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CreateProductFormData>(
    initialCreateProductFormData,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [productCode, setProductCode] = useState<string | null>(null);
  const [barcodeFileId, setBarcodeFileId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showStepErrors, setShowStepErrors] = useState(false);

  const handleNext = () => {
    setErrorMessage(null);

    if (step === 1 && !isStepOneComplete(formData)) {
      setShowStepErrors(true);
      return;
    }

    if (step === 2 && !hasUploadedImage(formData)) {
      setShowStepErrors(true);
      return;
    }

    setShowStepErrors(false);

    if (step === 1) {
      setStep(2);
      return;
    }

    if (step === 2) {
      const suggestedName = buildSuggestedProductName(formData);
      setFormData((prev) => ({
        ...prev,
        ProductName: suggestedName,
      }));
      setStep(3);
    }
  };

  const handlePrev = () => {
    setErrorMessage(null);
    setShowStepErrors(false);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async () => {
    if (!isProductNameFilled(formData)) {
      setShowStepErrors(true);
      setErrorMessage(null);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setShowStepErrors(false);

    try {
      const result = await new CreateProductService(new HttpClient()).Create({
        FormData: formData,
      });

      if (result.Success) {
        setProductCode(result.ProductCode);
        setBarcodeFileId(result.BarcodeFileId);
        setIsSuccess(true);
        return;
      }

      setErrorMessage(result.Message);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "ثبت محصول ناموفق بود.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExitSuccess = () => {
    setFormData(initialCreateProductFormData);
    setStep(1);
    setIsSuccess(false);
    setProductCode(null);
    setBarcodeFileId(null);
    setErrorMessage(null);
    setShowStepErrors(false);
  };

  const productName =
    typeof formData.ProductName === "string" ||
    typeof formData.ProductName === "number"
      ? String(formData.ProductName)
      : "";

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-wrap gap-3">
        <StepIndicator
          step={1}
          text="ثبت اطلاعات کالا"
          isActive={!isSuccess && step === 1}
        />
        <StepIndicator
          step={2}
          text="بارگذاری تصاویر"
          isActive={!isSuccess && step === 2}
        />
        <StepIndicator
          step={3}
          text="نام‌گذاری کالا"
          isActive={!isSuccess && step === 3}
        />
      </div>

      {step === 1 ? (
        <StepOne
          formData={formData}
          setFormData={setFormData}
          showErrors={showStepErrors}
        />
      ) : step === 2 ? (
        <StepTwo
          formData={formData}
          setFormData={setFormData}
          showErrors={showStepErrors}
        />
      ) : (
        <StepThree
          formData={formData}
          setFormData={setFormData}
          showErrors={showStepErrors}
        />
      )}

      {errorMessage ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </p>
      ) : null}

      <div className="flex items-center justify-between gap-3">
        {step > 1 ? (
          <NavigationButton
            text="قبلی"
            direction="prev"
            onClick={handlePrev}
            disabled={isSubmitting}
          />
        ) : (
          <span />
        )}

        {step < 3 ? (
          <NavigationButton text="بعدی" onClick={handleNext} />
        ) : (
          <NavigationButton
            text={isSubmitting ? "در حال ثبت..." : "ثبت"}
            onClick={() => {
              void handleSubmit();
            }}
            disabled={isSubmitting}
          />
        )}
      </div>

      {isSuccess ? (
        <ResultModal
          productCode={productCode}
          barcodeFileId={barcodeFileId}
          productName={productName}
          onExit={handleExitSuccess}
        />
      ) : null}
    </div>
  );
};

export default Main;
