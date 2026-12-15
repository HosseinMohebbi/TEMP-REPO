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
import { CreatePeopleGroupService } from "@/Application/PeopleGroups/Services/CreatePeopleGroupService";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import type { GetAvailableProvidersItemServiceOutputDTO } from "@/Application/Providers/DTOs/Output/GetAvailableProvidersServiceOutputDTO";
import { GetAllProvidersService } from "@/Application/Providers/Services/GetAllProvidersService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import MultiSelectDropDown from "@/Presentation/Panel/ui/MultiSelectDropDown";
import UserPickerButton from "@/Presentation/Panel/ui/UserPicker/UserPickerButton";
import UserPickerModal from "@/Presentation/Panel/ui/UserPicker/UserPickerModal";

type CreateGroupModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
};

type FieldName =
  | "Name"
  | "Code"
  | "ProvinceId"
  | "CityId"
  | "ProviderIds"
  | "ManagerUserId";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMPTY_FORM: CreateProductFormData = {
  Name: "",
  Code: "",
  ProvinceId: "",
  CityId: "",
  ProviderIds: [],
  ManagerUserId: [],
};

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

function getSelectedIds(
  value: CreateProductFormData[string] | undefined,
): number[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is number => typeof item === "number");
}

function getNumber(value: CreateProductFormData[string] | undefined): number {
  if (typeof value === "number") {
    return value;
  }

  const parsed = Number(getScalar(value));
  return Number.isFinite(parsed) ? parsed : NaN;
}

export function CreateGroupModal({
  isOpen,
  onClose,
  onCreated,
}: CreateGroupModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formKey, setFormKey] = useState(0);
  const [providers, setProviders] = useState<
    GetAvailableProvidersItemServiceOutputDTO[]
  >([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingOptions, setIsLoadingOptions] = useState(false);
  const [isUserPickerOpen, setIsUserPickerOpen] = useState(false);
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
      setFormKey((current) => current + 1);
      setFeedback(null);
      setIsSubmitting(false);
      setIsUserPickerOpen(false);
      return;
    }

    let cancelled = false;

    const loadOptions = async () => {
      setIsLoadingOptions(true);
      try {
        const http = new HttpClient();
        const [providersResult, provincesResult] = await Promise.all([
          new GetAllProvidersService(http).GetAll(),
          new GetProvincesService(http).GetProvinces(),
        ]);

        if (cancelled) {
          return;
        }

        setProviders(providersResult.Items);
        setProvinces(provincesResult);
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
    const errors: FieldErrors = {};
    const name = getScalar(formState.Name).trim();
    const code = getScalar(formState.Code).trim();
    const cityId = getNumber(formState.CityId);
    const providerIds = getSelectedIds(formState.ProviderIds);
    const managerUserIds = getSelectedIds(formState.ManagerUserId);

    if (!name) {
      errors.Name = "این فیلد اجباری می‌باشد";
    }
    if (!code) {
      errors.Code = "این فیلد اجباری می‌باشد";
    }
    if (!Number.isFinite(provinceId) || provinceId <= 0) {
      errors.ProvinceId = "این فیلد اجباری می‌باشد";
    }
    if (!Number.isFinite(cityId) || cityId <= 0) {
      errors.CityId = "این فیلد اجباری می‌باشد";
    }
    if (providerIds.length === 0) {
      errors.ProviderIds = "حداقل یک تأمین‌کننده انتخاب کنید.";
    }
    if (managerUserIds.length === 0) {
      errors.ManagerUserId = "این فیلد اجباری می‌باشد";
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

    const result = await new CreatePeopleGroupService(new HttpClient()).Create({
      Name: getScalar(formState.Name).trim(),
      Code: getScalar(formState.Code).trim(),
      ProvinceId: provinceId,
      CityId: getNumber(formState.CityId),
      ProviderIds: getSelectedIds(formState.ProviderIds),
      ManagerUserId: getSelectedIds(formState.ManagerUserId)[0]!,
    });

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    onCreated();
    onClose();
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
        aria-label="ثبت دستی گروه"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">ثبت دستی گروه</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        {isLoadingOptions ? (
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
              <div className="flex w-full flex-col gap-1.5 sm:col-span-2">
                <InputField
                  label="نام گروه"
                  name="Name"
                  placeholder="نام گروه را وارد کنید"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.Name ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.Name}
                  </span>
                ) : null}
              </div>

              <div className="flex w-full flex-col gap-1.5 sm:col-span-2">
                <InputField
                  label="شناسه گروه"
                  name="Code"
                  placeholder="شناسه گروه را وارد کنید"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.Code ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.Code}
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
                <MultiSelectDropDown
                  label="تأمین‌کننده‌ها / معرف‌ها"
                  name="ProviderIds"
                  placeholder="یک یا چند تأمین‌کننده انتخاب کنید"
                  options={providers.map((provider) => ({
                    id: provider.Id,
                    name: provider.Name,
                  }))}
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="حداقل یک تأمین‌کننده انتخاب کنید."
                />
                {fieldErrors.ProviderIds ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.ProviderIds}
                  </span>
                ) : null}
              </div>

              <div className="flex w-full flex-col gap-1.5 sm:col-span-2">
                <UserPickerButton
                  label="مسئول گروه"
                  count={getSelectedIds(formState.ManagerUserId).length}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                  showValidation={Boolean(fieldErrors.ManagerUserId)}
                  onClick={() => setIsUserPickerOpen(true)}
                />
                {fieldErrors.ManagerUserId ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.ManagerUserId}
                  </span>
                ) : null}
                <UserPickerModal
                  isOpen={isUserPickerOpen}
                  onClose={() => setIsUserPickerOpen(false)}
                  label="مسئول گروه"
                  name="ManagerUserId"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                  single
                />
              </div>
            </div>

            {feedback ? (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
                {feedback}
              </p>
            ) : null}

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                ثبت گروه
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
