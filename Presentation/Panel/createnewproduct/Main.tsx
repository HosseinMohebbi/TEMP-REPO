"use client";

import { useState } from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { CreateProductService } from "@/Application/Product/Services/CreateProductService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import NavigationButton from "./NavigationButton";
import ResultModal from "./ResultModal";
import StepIndicator from "./StepIndicator";
import StepOne from "./Steps/StepOne";
import StepTwo from "./Steps/StepTwo";

const initialCreateProductFormData: CreateProductFormData = {
  ProductName: "",
  MainCategoryId: "",
  SubCategoryId: "",
  AudienceGroup: "",
  ProductUnit: "",
  SizeUnits: [],
  ColorIds: [],
  BrandId: "",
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

const Main = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CreateProductFormData>(
    initialCreateProductFormData,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState(
    "محصول با موفقیت ثبت شد.",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleNext = () => {
    setErrorMessage(null);
    setStep(2);
  };

  const handlePrev = () => {
    setErrorMessage(null);
    setStep(1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await new CreateProductService(new HttpClient()).Create({
        FormData: formData,
      });

      if (result.Success) {
        setSuccessMessage(result.Message);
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

  const handleCreateNew = () => {
    setFormData(initialCreateProductFormData);
    setStep(1);
    setIsSuccess(false);
    setErrorMessage(null);
    setSuccessMessage("محصول با موفقیت ثبت شد.");
  };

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
      </div>

      {isSuccess ? (
        <ResultModal message={successMessage} />
      ) : step === 1 ? (
        <StepOne formData={formData} setFormData={setFormData} />
      ) : (
        <StepTwo formData={formData} setFormData={setFormData} />
      )}

      {!isSuccess && errorMessage ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </p>
      ) : null}

      {isSuccess ? (
        <div className="flex justify-center">
          <NavigationButton text="ثبت محصول جدید" onClick={handleCreateNew} />
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3">
          {step === 2 ? (
            <NavigationButton
              text="قبلی"
              direction="prev"
              onClick={handlePrev}
              disabled={isSubmitting}
            />
          ) : (
            <span />
          )}

          {step === 1 ? (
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
      )}
    </div>
  );
};

export default Main;
