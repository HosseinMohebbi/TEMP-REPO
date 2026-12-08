"use client";

import {
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { MapPin } from "lucide-react";
import type { GetCitiesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetCitiesServiceOutputDTO";
import type { GetProvincesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetProvincesServiceOutputDTO";
import { GetCitiesService } from "@/Application/Attributes/Services/GetCitiesService";
import { GetProvincesService } from "@/Application/Attributes/Services/GetProvincesService";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { toEnglishDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import StepTitleBox from "@/Presentation/Panel/createnewproduct/StepTitleBox";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";

export const EMPTY_ADDRESS_FORM: CreateProductFormData = {
  RecipientName: "",
  RecipientMobile: "",
  ProvinceId: "",
  CityId: "",
  PostalCode: "",
  Address: "",
};

type Props = {
  formState: CreateProductFormData;
  setFormState: Dispatch<SetStateAction<CreateProductFormData>>;
  className?: string;
};

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

function getNumber(value: CreateProductFormData[string] | undefined): number {
  if (typeof value === "number") {
    return value;
  }

  const parsed = Number(getScalar(value));
  return Number.isFinite(parsed) ? parsed : NaN;
}

export function isValidIranMobile(value: string): boolean {
  const normalized = toEnglishDigits(value).replace(/[\s-]/g, "");
  return /^09\d{9}$/.test(normalized);
}

export function isValidPostalCode(value: string): boolean {
  const normalized = toEnglishDigits(value).replace(/\s/g, "");
  return /^\d{10}$/.test(normalized);
}

export function validateAddressForm(formState: CreateProductFormData): string | null {
  if (!getScalar(formState.RecipientName).trim()) {
    return "نام فرد تحویل‌گیرنده را وارد کنید.";
  }

  const mobile = getScalar(formState.RecipientMobile).trim();
  if (!mobile) {
    return "شماره موبایل تحویل‌گیرنده را وارد کنید.";
  }
  if (!isValidIranMobile(mobile)) {
    return "شماره موبایل وارد شده معتبر نیست.";
  }

  const provinceId = getNumber(formState.ProvinceId);
  if (!Number.isFinite(provinceId) || provinceId <= 0) {
    return "استان را انتخاب کنید.";
  }

  const cityId = getNumber(formState.CityId);
  if (!Number.isFinite(cityId) || cityId <= 0) {
    return "شهر را انتخاب کنید.";
  }

  const postalCode = getScalar(formState.PostalCode).trim();
  if (!postalCode) {
    return "کد پستی را وارد کنید.";
  }
  if (!isValidPostalCode(postalCode)) {
    return "کد پستی باید ۱۰ رقم باشد.";
  }

  if (!getScalar(formState.Address).trim()) {
    return "آدرس تحویل را وارد کنید.";
  }

  return null;
}

const AdressSection = ({ formState, setFormState, className = "" }: Props) => {
  const [provinces, setProvinces] = useState<GetProvincesServiceOutputDTO[]>(
    [],
  );
  const [cities, setCities] = useState<GetCitiesServiceOutputDTO[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);

  const provinceId = getNumber(formState.ProvinceId);
  const hasProvince = Number.isFinite(provinceId) && provinceId > 0;

  const setFormStateSafe: Dispatch<SetStateAction<CreateProductFormData>> = (
    action,
  ) => {
    setFormState((previous) => {
      const next = typeof action === "function" ? action(previous) : action;

      if (next.ProvinceId !== previous.ProvinceId) {
        return {
          ...next,
          CityId: "",
        };
      }

      return next;
    });
  };

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      try {
        const result = await new GetProvincesService(
          new HttpClient(),
        ).GetProvinces();

        if (!cancelled) {
          setProvinces(result);
          setLoadError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setProvinces([]);
          setLoadError(
            error instanceof Error
              ? error.message
              : "بارگذاری استان‌ها ناموفق بود.",
          );
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      if (!hasProvince) {
        setCities([]);
        return;
      }

      try {
        const result = await new GetCitiesService(new HttpClient()).GetCities(
          provinceId,
        );

        if (!cancelled) {
          setCities(result);
          setLoadError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setCities([]);
          setLoadError(
            error instanceof Error
              ? error.message
              : "بارگذاری شهرها ناموفق بود.",
          );
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [hasProvince, provinceId]);

  return (
    <section
      className={`rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <StepTitleBox
        title="گیرنده و نشانی تحویل"
        icon={<MapPin className="size-5" />}
      />

      {loadError ? (
        <p className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
          {loadError}
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <InputField
          label="نام فرد تحویل‌گیرنده"
          name="RecipientName"
          placeholder="نام فرد تحویل‌گیرنده"
          state={formState}
          setter={setFormStateSafe}
          required
          validationMessage="این فیلد اجباری می‌باشد"
        />

        <InputField
          label="شماره موبایل تحویل‌گیرنده"
          name="RecipientMobile"
          placeholder="09120000000"
          state={formState}
          setter={setFormStateSafe}
          required
          validationMessage={
            !getScalar(formState.RecipientMobile).trim()
              ? "این فیلد اجباری می‌باشد"
              : "شماره موبایل وارد شده معتبر نیست."
          }
          validationFunction={(value) => isValidIranMobile(String(value))}
        />

        <InputField
          label="کد پستی"
          name="PostalCode"
          placeholder="کد پستی ۱۰ رقمی"
          state={formState}
          setter={setFormStateSafe}
          required
          validationMessage={
            !getScalar(formState.PostalCode).trim()
              ? "این فیلد اجباری می‌باشد"
              : "کد پستی باید ۱۰ رقم باشد."
          }
          validationFunction={(value) => isValidPostalCode(String(value))}
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <DropDownField
          label="استان"
          name="ProvinceId"
          placeholder="انتخاب استان"
          options={provinces.map((item) => ({
            id: item.Id,
            name: item.Name,
          }))}
          state={formState}
          setter={setFormStateSafe}
          required
          validationMessage="این فیلد اجباری می‌باشد"
        />

        <DropDownField
          label="شهر"
          name="CityId"
          placeholder={
            hasProvince ? "انتخاب شهر" : "ابتدا استان را انتخاب کنید"
          }
          options={cities.map((item) => ({
            id: item.Id,
            name: item.Name,
          }))}
          state={formState}
          setter={setFormStateSafe}
          required
          disabled={!hasProvince}
          validationMessage="این فیلد اجباری می‌باشد"
        />
      </div>

      <div className="mt-4">
        <TextAreaField
          label="آدرس"
          name="Address"
          placeholder="آدرس کامل تحویل"
          state={formState}
          setter={setFormStateSafe}
          required
          validationMessage="این فیلد اجباری می‌باشد"
          className="[&_textarea]:min-h-24"
        />
      </div>
    </section>
  );
};

export default AdressSection;
