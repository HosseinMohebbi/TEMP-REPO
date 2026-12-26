"use client";

import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { X } from "lucide-react";
import { GetActivityTypesService } from "@/Application/Attributes/Services/GetActivityTypesService";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import {
  PricingPolicy,
  ProviderTypeApiNameLabels,
  UnlimitedMaxOrdersCount,
} from "@/Application/Providers/Constants/ProviderConstants";
import { GetProviderService } from "@/Application/Providers/Services/GetProviderService";
import { GetProviderUsersService } from "@/Application/Providers/Services/GetProviderUsersService";
import { UpdateProviderService } from "@/Application/Providers/Services/UpdateProviderService";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";
import { GetAllUsersService } from "@/Application/Users/Services/GetAllUsersService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import MultiSelectDropDown from "@/Presentation/Panel/ui/MultiSelectDropDown";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";
import SelectedUsers from "@/Presentation/Panel/ui/UserPicker/SelectedUsers";

type EditProviderModalProps = {
  isOpen: boolean;
  providerId: number | null;
  onClose: () => void;
  onUpdated: () => void;
};

type ProviderTypeOption = {
  Id: number;
  Name: string;
  Label: string;
};

type FieldName =
  | "Name"
  | "ProviderType"
  | "IsActive"
  | "IsPublic"
  | "PricingPolicy"
  | "DiscountPercent"
  | "HasOrderLimit"
  | "MaxOrdersCount"
  | "UserIds";

type FieldErrors = Partial<Record<FieldName, string>>;

const STATUS_OPTIONS = [
  { id: 1, name: "فعال" },
  { id: 0, name: "غیرفعال" },
];

const PUBLIC_OPTIONS = [
  { id: true, name: "همه متقاضیان" },
  { id: false, name: "گروه های این تامین کننده" },
];

const PRICING_OPTIONS = [
  { id: PricingPolicy.Free, name: "رایگان" },
  {
    id: PricingPolicy.Discount,
    name: "اعمال درصد تخفیف از ارزش مرجع کالا",
  },
];

const ORDER_LIMIT_OPTIONS = [
  { id: 0, name: "بدون محدودیت" },
  { id: 1, name: "تعیین سقف" },
];

const EMPTY_FORM: CreateProductFormData = {
  Name: "",
  ProviderType: "",
  IsActive: 1,
  IsPublic: false,
  Description: "",
  PricingPolicy: PricingPolicy.Free,
  DiscountPercent: "",
  HasOrderLimit: 0,
  MaxOrdersCount: "",
  UserIds: [],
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

function getSelectedIds(
  value: CreateProductFormData[string] | undefined,
): number[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is number => typeof item === "number");
}

function formatUserOptionLabel(user: GetAllUsersItemServiceOutputDTO): string {
  const fullName =
    `${user.FirstName} ${user.LastName}`.trim() || user.UserName.trim();
  const nationalId = user.NationalId.trim();

  if (!nationalId) {
    return toPersianDigits(fullName);
  }

  return `${toPersianDigits(fullName)}-${toPersianDigits(nationalId)}`;
}

async function loadAllActiveUsers(): Promise<GetAllUsersItemServiceOutputDTO[]> {
  const service = new GetAllUsersService(new HttpClient());
  const pageSize = 100;
  const firstPage = await service.GetAll({
    IsActive: true,
    Page: 1,
    PageSize: pageSize,
  });
  const users = [...firstPage.Items];

  for (let page = 2; page <= firstPage.TotalPages; page += 1) {
    const nextPage = await service.GetAll({
      IsActive: true,
      Page: page,
      PageSize: pageSize,
    });
    users.push(...nextPage.Items);
  }

  return users;
}

export function EditProviderModal({
  isOpen,
  providerId,
  onClose,
  onUpdated,
}: EditProviderModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formKey, setFormKey] = useState(0);

  const [providerTypes, setProviderTypes] = useState<ProviderTypeOption[]>([]);
  const [activeUsers, setActiveUsers] = useState<
    GetAllUsersItemServiceOutputDTO[]
  >([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingOptions, setIsLoadingOptions] = useState(true);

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
    if (!isOpen || providerId == null) {
      setFormState(EMPTY_FORM);
      setFieldErrors({});
      setFeedback(null);
      setIsSuccess(false);
      setIsSubmitting(false);
      setIsLoadingOptions(true);
      setActiveUsers([]);
      setFormKey((current) => current + 1);
      return;
    }

    let cancelled = false;

    const loadOptions = async () => {
      try {
        const http = new HttpClient();

        const [types, provider, providerUsers, users] = await Promise.all([
          new GetActivityTypesService(http).GetActivityTypes(),
          // /api/Provider/get/{id}
          new GetProviderService(http).Get({ Id: providerId }),
          // /api/Provider/getusers/{id}
          new GetProviderUsersService(http).GetUsers(providerId),
          loadAllActiveUsers(),
        ]);

        if (cancelled) {
          return;
        }

        const mappedTypes = types.map((item) => ({
          Id: item.Id,
          Name: item.Name,
          Label: ProviderTypeApiNameLabels[item.Name] ?? item.Name,
        }));

        const hasLimit =
          provider.MaxOrdersCount > 0 &&
          provider.MaxOrdersCount < UnlimitedMaxOrdersCount;

        const usersById = new Map<number, GetAllUsersItemServiceOutputDTO>();
        for (const user of users) {
          usersById.set(user.Id, user);
        }
        for (const user of providerUsers.Users) {
          if (!usersById.has(user.Id)) {
            usersById.set(user.Id, {
              Id: user.Id,
              FirstName: user.Name,
              LastName: "",
              NationalId: "",
              PhoneNumber: "",
              UserName: user.UserName,
              IsActive: true,
            });
          }
        }

        setProviderTypes(mappedTypes);
        setActiveUsers(Array.from(usersById.values()));
        setFormState({
          Name: provider.Name ?? "",
          ProviderType: provider.ProviderType,
          IsActive: provider.IsActive ? 1 : 0,
          IsPublic: provider.IsPublic,
          Description: provider.Description ?? "",
          PricingPolicy: provider.PricingPolicy,
          DiscountPercent:
            provider.PricingPolicy === PricingPolicy.Discount &&
            provider.Discount > 0
              ? String(provider.Discount)
              : "",
          HasOrderLimit: hasLimit ? 1 : 0,
          MaxOrdersCount: hasLimit ? String(provider.MaxOrdersCount) : "",
          UserIds: providerUsers.Users.map((user) => user.Id),
        });
        setFormKey((current) => current + 1);
      } catch (loadError) {
        if (!cancelled) {
          setFeedback(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری اطلاعات تأمین‌کننده ناموفق بود.",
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
  }, [isOpen, providerId]);

  if (!isOpen || providerId == null) {
    return null;
  }

  const pricingPolicy = getNumber(formState.PricingPolicy);
  const hasOrderLimit = getNumber(formState.HasOrderLimit) === 1;
  const selectedUserIds = getSelectedIds(formState.UserIds);
  const selectedUsers = selectedUserIds
    .map((userId) => activeUsers.find((user) => user.Id === userId))
    .filter((user): user is GetAllUsersItemServiceOutputDTO => user != null);

  const removeSelectedUser = (userId: number) => {
    setFormStateWithErrorClear((previous) => ({
      ...previous,
      UserIds: getSelectedIds(previous.UserIds).filter((id) => id !== userId),
    }));
  };

  const validateForm = (): FieldErrors => {
    const errors: FieldErrors = {};
    const name = getScalar(formState.Name).trim();
    const providerType = getNumber(formState.ProviderType);
    const isActive = getNumber(formState.IsActive);

    if (!name) {
      errors.Name = "این فیلد اجباری می‌باشد";
    }
    if (!Number.isFinite(providerType) || providerType <= 0) {
      errors.ProviderType = "این فیلد اجباری می‌باشد";
    }
    if (!Number.isFinite(isActive)) {
      errors.IsActive = "این فیلد اجباری می‌باشد";
    }
    if (typeof formState.IsPublic !== "boolean") {
      errors.IsPublic = "این فیلد اجباری می‌باشد";
    }
    if (!Number.isFinite(pricingPolicy)) {
      errors.PricingPolicy = "این فیلد اجباری می‌باشد";
    }

    if (pricingPolicy === PricingPolicy.Discount) {
      const discount = Number(getScalar(formState.DiscountPercent).trim());
      if (
        !getScalar(formState.DiscountPercent).trim() ||
        Number.isNaN(discount) ||
        discount <= 0 ||
        discount > 100
      ) {
        errors.DiscountPercent = "درصد تخفیف باید عددی بین ۱ تا ۱۰۰ باشد.";
      }
    }

    if (hasOrderLimit) {
      const maxOrders = Number(getScalar(formState.MaxOrdersCount).trim());
      if (
        !getScalar(formState.MaxOrdersCount).trim() ||
        Number.isNaN(maxOrders) ||
        !Number.isInteger(maxOrders) ||
        maxOrders <= 0
      ) {
        errors.MaxOrdersCount =
          "سقف مجاز سفارش باید عدد صحیح بزرگ‌تر از صفر باشد.";
      }
    }

    if (selectedUserIds.length === 0) {
      errors.UserIds = "حداقل یک کاربر برای تأمین‌کننده انتخاب کنید.";
    }

    return errors;
  };

  const handleSubmit = async () => {
    const clientErrors = validateForm();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setFormKey((current) => current + 1);
      setFeedback(null);
      setIsSuccess(false);
      return;
    }

    const selectedUserNames = selectedUserIds
      .map(
        (userId) =>
          activeUsers.find((user) => user.Id === userId)?.UserName?.trim() ??
          "",
      )
      .filter(Boolean);

    if (selectedUserNames.length === 0) {
      setFieldErrors({
        UserIds: "حداقل یک کاربر برای تأمین‌کننده انتخاب کنید.",
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    setIsSuccess(false);
    setFieldErrors({});

    const discount =
      pricingPolicy === PricingPolicy.Discount
        ? Number(getScalar(formState.DiscountPercent).trim())
        : null;

    const result = await new UpdateProviderService(new HttpClient()).Update({
      Id: providerId,
      Name: getScalar(formState.Name).trim(),
      ProviderType: getNumber(formState.ProviderType),
      IsActive: getNumber(formState.IsActive) === 1,
      Description: getScalar(formState.Description).trim(),
      PricingPolicy: pricingPolicy,
      Discount: discount,
      MaxOrdersCount: hasOrderLimit
        ? Number(getScalar(formState.MaxOrdersCount).trim())
        : UnlimitedMaxOrdersCount,
      IsPublic: formState.IsPublic === true,
      Users: selectedUserNames,
    });

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      setIsSuccess(false);
      return;
    }

    setFeedback(result.Message);
    setIsSuccess(true);
    onUpdated();
    window.setTimeout(() => {
      onClose();
    }, 800);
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
        aria-label="ویرایش تأمین‌کننده / خیر"
        tabIndex={-1}
        className="relative z-10 flex h-dvh w-full max-w-full flex-col overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-none sm:max-w-5xl sm:overflow-hidden sm:rounded-2xl sm:p-6"
      >
        <div className="mb-4 flex shrink-0 items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">
            ویرایش تأمین‌کننده / خیر
          </h2>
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
            className="flex min-h-0 flex-1 flex-col gap-4"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void handleSubmit();
            }}
          >
            <div
              key={formKey}
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              <div className="flex w-full flex-col gap-1.5 sm:col-span-2 lg:col-span-3">
                <InputField
                  label="نام حقیقی / حقوقی تأمین‌کننده / خیر"
                  name="Name"
                  placeholder="نام تأمین‌کننده / خیر"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.Name ? (
                  <span className="text-xs text-red-500">{fieldErrors.Name}</span>
                ) : null}
              </div>

              <div className="flex w-full flex-col gap-1.5">
                <DropDownField
                  label="نوع تأمین‌کننده / خیر"
                  name="ProviderType"
                  placeholder="انتخاب نوع"
                  options={providerTypes.map((item) => ({
                    id: item.Id,
                    name: item.Label,
                  }))}
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.ProviderType ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.ProviderType}
                  </span>
                ) : null}
              </div>

              <div className="flex w-full flex-col gap-1.5">
                <DropDownField
                  label="وضعیت"
                  name="IsActive"
                  placeholder="انتخاب وضعیت"
                  options={STATUS_OPTIONS}
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.IsActive ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.IsActive}
                  </span>
                ) : null}
              </div>

              <div className="flex w-full flex-col gap-1.5">
                <DropDownField
                  label="مشاهده کالا های این تامین کننده توسط"
                  name="IsPublic"
                  placeholder="انتخاب کنید"
                  options={PUBLIC_OPTIONS}
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.IsPublic ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.IsPublic}
                  </span>
                ) : null}
              </div>

              <div className="flex w-full flex-col gap-1.5">
                <DropDownField
                  label="مبنای بهای کالا"
                  name="PricingPolicy"
                  placeholder="انتخاب مبنا"
                  options={PRICING_OPTIONS}
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.PricingPolicy ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.PricingPolicy}
                  </span>
                ) : null}
              </div>

              {pricingPolicy === PricingPolicy.Discount ? (
                <div className="flex w-full flex-col gap-1.5">
                  <InputField
                    label="درصد تخفیف از ارزش مرجع کالا"
                    name="DiscountPercent"
                    placeholder="مثلاً ۱۰"
                    state={formState}
                    setter={setFormStateWithErrorClear}
                    required
                    validationMessage="درصد تخفیف باید عددی بین ۱ تا ۱۰۰ باشد."
                    validationFunction={(value) => {
                      const discount = Number(String(value).trim());
                      return (
                        !Number.isNaN(discount) &&
                        discount > 0 &&
                        discount <= 100
                      );
                    }}
                  />
                  {fieldErrors.DiscountPercent ? (
                    <span className="text-xs text-red-500">
                      {fieldErrors.DiscountPercent}
                    </span>
                  ) : null}
                </div>
              ) : null}

              <div className="flex w-full flex-col gap-1.5">
                <DropDownField
                  label="سقف پیش‌فرض کالا"
                  name="HasOrderLimit"
                  placeholder="انتخاب محدودیت"
                  options={ORDER_LIMIT_OPTIONS}
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.HasOrderLimit ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.HasOrderLimit}
                  </span>
                ) : null}
              </div>

              {hasOrderLimit ? (
                <div className="flex w-full flex-col gap-1.5">
                  <InputField
                    label="سقف مجاز سفارش"
                    name="MaxOrdersCount"
                    placeholder="مثلاً ۱۰"
                    state={formState}
                    setter={setFormStateWithErrorClear}
                    required
                    validationMessage="سقف مجاز سفارش باید عدد صحیح بزرگ‌تر از صفر باشد."
                    validationFunction={(value) => {
                      const maxOrders = Number(String(value).trim());
                      return (
                        Number.isInteger(maxOrders) &&
                        !Number.isNaN(maxOrders) &&
                        maxOrders > 0
                      );
                    }}
                  />
                  {fieldErrors.MaxOrdersCount ? (
                    <span className="text-xs text-red-500">
                      {fieldErrors.MaxOrdersCount}
                    </span>
                  ) : null}
                </div>
              ) : null}

              <div className="flex w-full flex-col gap-1.5 sm:col-span-2 lg:col-span-3">
                <TextAreaField
                  label="توضیح کوتاه"
                  name="Description"
                  placeholder="توضیح کوتاه درباره تأمین‌کننده / خیر"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  className="[&_textarea]:min-h-16 [&_textarea]:resize-none"
                />
              </div>

              <div className="flex w-full flex-col gap-1.5 sm:col-span-2 lg:col-span-3">
                <MultiSelectDropDown
                  label="کاربران تأمین‌کننده"
                  name="UserIds"
                  placeholder="انتخاب کاربران"
                  options={activeUsers.map((user) => ({
                    id: user.Id,
                    name: formatUserOptionLabel(user),
                  }))}
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="حداقل یک کاربر برای تأمین‌کننده انتخاب کنید."
                />
                {fieldErrors.UserIds ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.UserIds}
                  </span>
                ) : null}
                {selectedUsers.length > 0 ? (
                  <div className="mt-2 flex flex-col gap-1.5">
                    <span className="text-sm font-medium text-foreground">
                      کاربران انتخاب‌شده
                    </span>
                    <SelectedUsers
                      users={selectedUsers}
                      onRemove={removeSelectedUser}
                    />
                  </div>
                ) : null}
              </div>
            </div>

            {feedback ? (
              <p
                className={`shrink-0 rounded-xl px-3 py-2 text-sm leading-6 ${
                  isSuccess
                    ? "bg-brand-soft text-brand"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {feedback}
              </p>
            ) : null}

            <div className="mt-auto flex shrink-0 flex-col-reverse gap-2 pt-1 sm:flex-row sm:items-center sm:justify-start">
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
