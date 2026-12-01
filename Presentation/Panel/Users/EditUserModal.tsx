"use client";

import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { X } from "lucide-react";
import type { GetCitiesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetCitiesServiceOutputDTO";
import type { GetProvincesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetProvincesServiceOutputDTO";
import { GetCitiesService } from "@/Application/Attributes/Services/GetCitiesService";
import { GetProvincesService } from "@/Application/Attributes/Services/GetProvincesService";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { GetUserService } from "@/Application/Users/Services/GetUserService";
import { UpdateUserService } from "@/Application/Users/Services/UpdateUserService";
import { toEnglishDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";

type EditUserModalProps = {
  isOpen: boolean;
  userId: number | null;
  onClose: () => void;
  onUpdated: () => void;
};

type FieldName =
  | "FirstName"
  | "LastName"
  | "NationalId"
  | "PhoneNumber"
  | "UserName"
  | "Email"
  | "ProvinceId"
  | "CityId"
  | "Address";

type FieldErrors = Partial<Record<FieldName, string>>;

const EMPTY_FORM: CreateProductFormData = {
  FirstName: "",
  LastName: "",
  NationalId: "",
  PhoneNumber: "",
  UserName: "",
  Email: "",
  ProvinceId: "",
  CityId: "",
  Address: "",
  PeopleGroupId: "",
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

function isValidIranMobile(value: string): boolean {
  const normalized = toEnglishDigits(value).replace(/[\s-]/g, "");
  return /^09\d{9}$/.test(normalized);
}

function mapServerErrorToFields(message: string): FieldErrors {
  const normalized = message.toLowerCase();

  if (
    message.includes("کد ملی") ||
    normalized.includes("nationalid") ||
    normalized.includes("national id")
  ) {
    return { NationalId: message };
  }

  if (
    message.includes("تلفن") ||
    message.includes("تماس") ||
    message.includes("موبایل") ||
    normalized.includes("phone")
  ) {
    return { PhoneNumber: message };
  }

  if (
    message.includes("نام کاربری") ||
    normalized.includes("username") ||
    normalized.includes("user name")
  ) {
    return { UserName: message };
  }

  if (message.includes("استان") || normalized.includes("province")) {
    return { ProvinceId: message };
  }

  if (message.includes("شهر") || normalized.includes("city")) {
    return { CityId: message };
  }

  if (message.includes("آدرس") || normalized.includes("address")) {
    return { Address: message };
  }

  return {};
}

export function EditUserModal({
  isOpen,
  userId,
  onClose,
  onUpdated,
}: EditUserModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [provinces, setProvinces] = useState<GetProvincesServiceOutputDTO[]>(
    [],
  );
  const [cities, setCities] = useState<GetCitiesServiceOutputDTO[]>([]);

  const provinceId = getNumber(formState.ProvinceId);

  const setFormStateWithErrorClear: Dispatch<
    SetStateAction<CreateProductFormData>
  > = (action) => {
    setFormState((previous) => {
      const next = typeof action === "function" ? action(previous) : action;
      const changedFields = (
        Object.keys(next) as Array<keyof CreateProductFormData>
      ).filter((key) => next[key] !== previous[key]);

      if (changedFields.length > 0) {
        setFieldErrors((current) => {
          const updated = { ...current };
          for (const field of changedFields) {
            if (field in updated) {
              delete updated[field as FieldName];
            }
          }
          return updated;
        });
      }

      if (
        changedFields.includes("ProvinceId") &&
        next.ProvinceId !== previous.ProvinceId
      ) {
        return {
          ...next,
          CityId: "",
        };
      }

      return next;
    });
  };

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
      setFormState(EMPTY_FORM);
      setFieldErrors({});
      setFeedback(null);
      setIsLoading(false);
      setIsSubmitting(false);
      setProvinces([]);
      setCities([]);
      setFormKey((current) => current + 1);
      return;
    }

    if (userId === null) {
      return;
    }

    let cancelled = false;

    const loadUser = async () => {
      setIsLoading(true);
      setFeedback(null);
      setFieldErrors({});

      try {
        const http = new HttpClient();
        const [user, provincesResult] = await Promise.all([
          new GetUserService(http).GetById(userId),
          new GetProvincesService(http).GetProvinces(),
        ]);

        if (cancelled) {
          return;
        }

        setProvinces(provincesResult);
        setFormState({
          FirstName: user.FirstName ?? "",
          LastName: user.LastName ?? "",
          NationalId: user.NationalId ?? "",
          PhoneNumber: user.PhoneNumber ?? "",
          UserName: user.UserName ?? "",
          Email: "",
          ProvinceId: user.ProvinceId > 0 ? user.ProvinceId : "",
          CityId: user.CityId > 0 ? user.CityId : "",
          Address: user.Address ?? "",
          PeopleGroupId: user.PeopleGroupId ?? "",
        });
        setFormKey((current) => current + 1);
      } catch (error) {
        if (!cancelled) {
          setFeedback(
            error instanceof Error
              ? error.message
              : "بارگذاری اطلاعات کاربر ناموفق بود.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadUser();

    return () => {
      cancelled = true;
    };
  }, [isOpen, userId]);

  useEffect(() => {
    if (!isOpen || !Number.isFinite(provinceId) || provinceId <= 0) {
      setCities([]);
      return;
    }

    let cancelled = false;

    const loadCities = async () => {
      try {
        const nextCities = await new GetCitiesService(
          new HttpClient(),
        ).GetCities(provinceId);

        if (cancelled) {
          return;
        }

        setCities(nextCities);
      } catch (loadError) {
        if (!cancelled) {
          setCities([]);
          setFeedback(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری شهرها ناموفق بود.",
          );
        }
      }
    };

    void loadCities();

    return () => {
      cancelled = true;
    };
  }, [isOpen, provinceId]);

  if (!isOpen || userId === null) {
    return null;
  }

  const validateForm = (): FieldErrors => {
    const firstName = getScalar(formState.FirstName).trim();
    const lastName = getScalar(formState.LastName).trim();
    const nationalId = toEnglishDigits(
      getScalar(formState.NationalId).trim(),
    ).replace(/\s/g, "");
    const phoneNumber = toEnglishDigits(
      getScalar(formState.PhoneNumber).trim(),
    ).replace(/[\s-]/g, "");
    const userName = getScalar(formState.UserName).trim();
    const address = getScalar(formState.Address).trim();
    const cityId = getNumber(formState.CityId);
    const errors: FieldErrors = {};

    if (!firstName) {
      errors.FirstName = "این فیلد اجباری می‌باشد";
    }
    if (!lastName) {
      errors.LastName = "این فیلد اجباری می‌باشد";
    }
    if (!nationalId) {
      errors.NationalId = "این فیلد اجباری می‌باشد";
    }
    if (!phoneNumber) {
      errors.PhoneNumber = "این فیلد اجباری می‌باشد";
    } else if (!isValidIranMobile(phoneNumber)) {
      errors.PhoneNumber = "شماره تلفن وارد شده معتبر نیست.";
    }
    if (!userName) {
      errors.UserName = "این فیلد اجباری می‌باشد";
    }
    if (!Number.isFinite(provinceId) || provinceId <= 0) {
      errors.ProvinceId = "این فیلد اجباری می‌باشد";
    }
    if (!Number.isFinite(cityId) || cityId <= 0) {
      errors.CityId = "این فیلد اجباری می‌باشد";
    }
    if (!address) {
      errors.Address = "این فیلد اجباری می‌باشد";
    }

    return errors;
  };

  const handleSubmit = async () => {
    const clientErrors = validateForm();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setFormKey((current) => current + 1);
      setFeedback(null);
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    setFieldErrors({});

    const peopleGroupId = getNumber(formState.PeopleGroupId);

    const result = await new UpdateUserService(new HttpClient()).Update({
      Id: userId,
      Name: getScalar(formState.FirstName).trim(),
      LastName: getScalar(formState.LastName).trim(),
      NationalId: toEnglishDigits(getScalar(formState.NationalId).trim()).replace(
        /\s/g,
        "",
      ),
      PhoneNumber: toEnglishDigits(
        getScalar(formState.PhoneNumber).trim(),
      ).replace(/[\s-]/g, ""),
      UserName: getScalar(formState.UserName).trim(),
      Email: getScalar(formState.Email).trim() || undefined,
      ProvinceId: provinceId,
      CityId: getNumber(formState.CityId),
      Address: getScalar(formState.Address).trim(),
      PeopleGroupId: Number.isFinite(peopleGroupId) ? peopleGroupId : 0,
    });

    setIsSubmitting(false);

    if (!result.Success) {
      const mapped = mapServerErrorToFields(result.Message);
      if (Object.keys(mapped).length > 0) {
        setFieldErrors(mapped);
        setFeedback(null);
      } else {
        setFeedback(result.Message);
      }
      return;
    }

    onUpdated();
    onClose();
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
        aria-label="ویرایش کاربر"
        tabIndex={-1}
        className="relative z-10 h-dvh w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">ویرایش کاربر</h2>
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
            در حال بارگذاری اطلاعات کاربر...
          </p>
        ) : (
          <form
            className="space-y-4"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void handleSubmit();
            }}
          >
            <div key={formKey} className="grid gap-4 sm:grid-cols-2">
              <div className="flex w-full flex-col gap-1.5">
                <InputField
                  label="نام"
                  name="FirstName"
                  placeholder="نام"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.FirstName ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.FirstName}
                  </span>
                ) : null}
              </div>
              <div className="flex w-full flex-col gap-1.5">
                <InputField
                  label="نام خانوادگی"
                  name="LastName"
                  placeholder="نام خانوادگی"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.LastName ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.LastName}
                  </span>
                ) : null}
              </div>
              <div className="flex w-full flex-col gap-1.5">
                <InputField
                  label="کد ملی"
                  name="NationalId"
                  placeholder="کد ملی"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.NationalId ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.NationalId}
                  </span>
                ) : null}
              </div>
              <div className="flex w-full flex-col gap-1.5">
                <InputField
                  label="شماره تماس"
                  name="PhoneNumber"
                  placeholder="09123456789"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage={
                    !getScalar(formState.PhoneNumber).trim()
                      ? "این فیلد اجباری می‌باشد"
                      : "شماره تلفن وارد شده معتبر نیست."
                  }
                  validationFunction={(value) =>
                    isValidIranMobile(String(value))
                  }
                />
                {fieldErrors.PhoneNumber ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.PhoneNumber}
                  </span>
                ) : null}
              </div>
              <div className="flex w-full flex-col gap-1.5">
                <InputField
                  label="نام کاربری"
                  name="UserName"
                  placeholder="نام کاربری"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.UserName ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.UserName}
                  </span>
                ) : null}
              </div>
              <div className="flex w-full flex-col gap-1.5">
                <InputField
                  label="ایمیل"
                  name="Email"
                  placeholder="در صورت عدم تغییر خالی بگذارید"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                />
                {fieldErrors.Email ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.Email}
                  </span>
                ) : null}
              </div>
              <div className="flex w-full flex-col gap-1.5">
                <DropDownField
                  label="استان"
                  name="ProvinceId"
                  placeholder="انتخاب استان"
                  options={provinces.map((item) => ({
                    id: item.Id,
                    name: item.Name,
                  }))}
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.ProvinceId ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.ProvinceId}
                  </span>
                ) : null}
              </div>
              <div className="flex w-full flex-col gap-1.5">
                <DropDownField
                  label="شهر"
                  name="CityId"
                  placeholder={
                    Number.isFinite(provinceId) && provinceId > 0
                      ? "انتخاب شهر"
                      : "ابتدا استان را انتخاب کنید"
                  }
                  options={cities.map((item) => ({
                    id: item.Id,
                    name: item.Name,
                  }))}
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  disabled={!Number.isFinite(provinceId) || provinceId <= 0}
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.CityId ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.CityId}
                  </span>
                ) : null}
              </div>
              <div className="flex w-full flex-col gap-1.5 sm:col-span-2">
                <TextAreaField
                  label="آدرس"
                  name="Address"
                  placeholder="آدرس"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                  className="[&_textarea]:min-h-20 [&_textarea]:resize-none"
                />
                {fieldErrors.Address ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.Address}
                  </span>
                ) : null}
              </div>
            </div>

            {feedback ? (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
                {feedback}
              </p>
            ) : null}

            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:items-center sm:justify-start">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                ذخیره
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
        )}
      </div>
    </div>
  );
}
