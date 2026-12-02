"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { Check, Copy, X } from "lucide-react";
import type { GetCitiesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetCitiesServiceOutputDTO";
import type { GetProvincesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetProvincesServiceOutputDTO";
import { GetCitiesService } from "@/Application/Attributes/Services/GetCitiesService";
import { GetProvincesService } from "@/Application/Attributes/Services/GetProvincesService";
import type { GetAllPeopleGroupsItemServiceOutputDTO } from "@/Application/PeopleGroups/DTOs/Output/GetAllPeopleGroupsServiceOutputDTO";
import { GetAllPeopleGroupsService } from "@/Application/PeopleGroups/Services/GetAllPeopleGroupsService";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { CreateUserService } from "@/Application/Users/Services/CreateUserService";
import { toEnglishDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";

type CreateUserModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
};

type FieldName =
  | "FirstName"
  | "LastName"
  | "NationalId"
  | "PhoneNumber"
  | "Email"
  | "ProvinceId"
  | "CityId"
  | "Address"
  | "IsPeopleGroupMember"
  | "PeopleGroupId";

type FieldErrors = Partial<Record<FieldName, string>>;

const EMPTY_FORM: CreateProductFormData = {
  FirstName: "",
  LastName: "",
  NationalId: "",
  PhoneNumber: "",
  Email: "",
  ProvinceId: "",
  CityId: "",
  Address: "",
  IsPeopleGroupMember: false,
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

  if (message.includes("استان") || normalized.includes("province")) {
    return { ProvinceId: message };
  }

  if (message.includes("شهر") || normalized.includes("city")) {
    return { CityId: message };
  }

  if (message.includes("آدرس") || normalized.includes("address")) {
    return { Address: message };
  }

  if (
    message.includes("گروه") ||
    normalized.includes("peoplegroup") ||
    normalized.includes("people group")
  ) {
    return { PeopleGroupId: message };
  }

  return {};
}

export function CreateUserModal({
  isOpen,
  onClose,
  onCreated,
}: CreateUserModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdPassword, setCreatedPassword] = useState<string | null>(null);
  const [createdMessage, setCreatedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [isLoadingOptions, setIsLoadingOptions] = useState(false);

  const [provinces, setProvinces] = useState<GetProvincesServiceOutputDTO[]>(
    [],
  );
  const [cities, setCities] = useState<GetCitiesServiceOutputDTO[]>([]);
  const [peopleGroups, setPeopleGroups] = useState<
    GetAllPeopleGroupsItemServiceOutputDTO[]
  >([]);

  const isPasswordVisible = Boolean(createdPassword);
  const provinceId = getNumber(formState.ProvinceId);

  const handleClose = useCallback(() => {
    setFormState(EMPTY_FORM);
    setFieldErrors({});
    setFeedback(null);
    setIsSubmitting(false);
    setCreatedPassword(null);
    setCreatedMessage(null);
    setCopied(false);
    setCities([]);
    setFormKey((current) => current + 1);
    onClose();
  }, [onClose]);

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
      if (event.key === "Escape" && !isPasswordVisible) {
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleClose, isOpen, isPasswordVisible]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    let cancelled = false;

    const loadOptions = async () => {
      setIsLoadingOptions(true);
      setFeedback(null);

      try {
        const http = new HttpClient();
        const [provincesResult, groupsResult] = await Promise.all([
          new GetProvincesService(http).GetProvinces(),
          new GetAllPeopleGroupsService(http).GetAll({
            IsActive: true,
            Page: 1,
            PageSize: 100,
          }),
        ]);

        if (cancelled) {
          return;
        }

        setProvinces(provincesResult);
        setPeopleGroups(groupsResult.Items);
      } catch (loadError) {
        if (!cancelled) {
          setFeedback(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری اطلاعات فرم ناموفق بود.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoadingOptions(false);
        }
      }
    };

    void loadOptions();

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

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

  if (!isOpen) {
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
    const address = getScalar(formState.Address).trim();
    const cityId = getNumber(formState.CityId);
    const isPeopleGroupMember = formState.IsPeopleGroupMember === true;
    const peopleGroupId = getNumber(formState.PeopleGroupId);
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
    if (!Number.isFinite(provinceId) || provinceId <= 0) {
      errors.ProvinceId = "این فیلد اجباری می‌باشد";
    }
    if (!Number.isFinite(cityId) || cityId <= 0) {
      errors.CityId = "این فیلد اجباری می‌باشد";
    }
    if (!address) {
      errors.Address = "این فیلد اجباری می‌باشد";
    }
    if (
      isPeopleGroupMember &&
      (!Number.isFinite(peopleGroupId) || peopleGroupId <= 0)
    ) {
      errors.PeopleGroupId = "این فیلد اجباری می‌باشد";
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

    const result = await new CreateUserService(new HttpClient()).Create({
      FirstName: getScalar(formState.FirstName).trim(),
      LastName: getScalar(formState.LastName).trim(),
      NationalId: toEnglishDigits(
        getScalar(formState.NationalId).trim(),
      ).replace(/\s/g, ""),
      PhoneNumber: toEnglishDigits(
        getScalar(formState.PhoneNumber).trim(),
      ).replace(/[\s-]/g, ""),
      Email: getScalar(formState.Email).trim() || undefined,
      ProvinceId: provinceId,
      CityId: getNumber(formState.CityId),
      Address: getScalar(formState.Address).trim(),
      PeopleGroupId:
        formState.IsPeopleGroupMember === true
          ? getNumber(formState.PeopleGroupId)
          : null,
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

    onCreated();
    setCreatedMessage(result.Message || "کاربر با موفقیت ایجاد شد.");
    setCreatedPassword(result.Password || null);
    setCopied(false);

    if (!result.Password) {
      setFeedback(result.Message);
    }
  };

  const handleCopyPassword = async () => {
    if (!createdPassword) {
      return;
    }

    try {
      await navigator.clipboard.writeText(createdPassword);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
      {isPasswordVisible ? (
        <div className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[2px]" />
      ) : (
        <button
          type="button"
          className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[2px]"
          aria-label="بستن"
          onClick={handleClose}
        />
      )}

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={isPasswordVisible ? "رمز عبور موقت کاربر" : "افزودن کاربر"}
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">
            {isPasswordVisible ? "رمز عبور موقت کاربر" : "افزودن کاربر"}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        {isPasswordVisible ? (
          <div className="space-y-4">
            <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm leading-6 text-brand">
              {createdMessage}
            </p>

            <div className="rounded-2xl border border-border bg-surface p-4">
              <p className="text-sm font-bold text-foreground">رمز عبور موقت</p>
              <p className="mt-1 text-xs leading-6 text-muted">
                این رمز را کپی کنید؛ پس از بستن این پنجره دیگر نمایش داده
                نمی‌شود.
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                <code
                  dir="ltr"
                  className="block flex-1 break-all rounded-xl bg-white px-3.5 py-3 text-left font-mono text-base tracking-wide text-foreground"
                >
                  {createdPassword}
                </code>
                <button
                  type="button"
                  onClick={() => {
                    void handleCopyPassword();
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-brand bg-white px-4 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft"
                >
                  {copied ? (
                    <>
                      <Check className="size-4" aria-hidden strokeWidth={1.8} />
                      کپی شد
                    </>
                  ) : (
                    <>
                      <Copy className="size-4" aria-hidden strokeWidth={1.8} />
                      کپی رمز
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-xs leading-6 text-muted">
              برای بستن این پنجره فقط از دکمه ضربدر استفاده کنید.
            </p>
          </div>
        ) : isLoadingOptions ? (
          <p className="py-10 text-center text-sm text-muted">
            در حال بارگذاری اطلاعات فرم...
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
              <div className="flex w-full flex-col gap-1.5 sm:col-span-2">
                <InputField
                  label="ایمیل"
                  name="Email"
                  placeholder="ایمیل"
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
              <div className="flex w-full flex-col gap-2 sm:col-span-2">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-foreground">
                  <input
                    type="checkbox"
                    checked={formState.IsPeopleGroupMember === true}
                    onChange={(event) => {
                      const checked = event.target.checked;
                      setFormStateWithErrorClear((prev) => ({
                        ...prev,
                        IsPeopleGroupMember: checked,
                        PeopleGroupId: checked ? prev.PeopleGroupId || "" : "",
                      }));
                    }}
                    className="size-4 accent-brand"
                  />
                  کاربر عضو گروه مردمیست
                </label>

                {formState.IsPeopleGroupMember === true ? (
                  <>
                    <DropDownField
                      label="گروه مردمی"
                      name="PeopleGroupId"
                      placeholder="انتخاب گروه مردمی"
                      options={peopleGroups.map((group) => ({
                        id: group.Id,
                        name: group.Name,
                      }))}
                      state={formState}
                      setter={setFormStateWithErrorClear}
                      required
                      validationMessage="این فیلد اجباری می‌باشد"
                    />
                    {fieldErrors.PeopleGroupId ? (
                      <span className="text-xs text-red-500">
                        {fieldErrors.PeopleGroupId}
                      </span>
                    ) : null}
                  </>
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
                onClick={handleClose}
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
