"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { X } from "lucide-react";
import { GetPeopleGroupService } from "@/Application/PeopleGroups/Services/GetPeopleGroupService";
import { UpdatePeopleGroupService } from "@/Application/PeopleGroups/Services/UpdatePeopleGroupService";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import type { GetAvailableProvidersItemServiceOutputDTO } from "@/Application/Providers/DTOs/Output/GetAvailableProvidersServiceOutputDTO";
import { GetAllProvidersService } from "@/Application/Providers/Services/GetAllProvidersService";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";
import { GetAllUsersService } from "@/Application/Users/Services/GetAllUsersService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import MultiSelectDropDown from "@/Presentation/Panel/ui/MultiSelectDropDown";

type EditGroupModalProps = {
  isOpen: boolean;
  groupId: number | null;
  isActive: boolean;
  onClose: () => void;
  onUpdated: () => void;
};

type FieldName = "Name" | "ProviderIds" | "ManagerUserId";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMPTY_FORM: CreateProductFormData = {
  Name: "",
  ProviderIds: [],
  ManagerUserId: "",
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

function formatUserLabel(user: GetAllUsersItemServiceOutputDTO) {
  const fullName = `${user.FirstName ?? ""} ${user.LastName ?? ""}`.trim();
  if (fullName && user.UserName) {
    return `${fullName} – ${user.UserName}`;
  }
  return fullName || user.UserName || String(user.Id);
}

export function EditGroupModal({
  isOpen,
  groupId,
  isActive,
  onClose,
  onUpdated,
}: EditGroupModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formKey, setFormKey] = useState(0);
  const [providers, setProviders] = useState<
    GetAvailableProvidersItemServiceOutputDTO[]
  >([]);
  const [users, setUsers] = useState<GetAllUsersItemServiceOutputDTO[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = useCallback(() => {
    setFormState(EMPTY_FORM);
    setFieldErrors({});
    setFormKey((current) => current + 1);
    setFeedback(null);
    setIsSubmitting(false);
    setIsLoading(false);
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
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleClose, isOpen]);

  useEffect(() => {
    if (!isOpen || groupId === null) {
      return;
    }

    let cancelled = false;

    const loadData = async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      setIsLoading(true);
      setFeedback(null);

      try {
        const http = new HttpClient();
        const [group, providersResult, usersResult] = await Promise.all([
          new GetPeopleGroupService(http).GetById(groupId),
          new GetAllProvidersService(http).GetAll(),
          new GetAllUsersService(http).GetAll({
            IsActive: true,
            Page: 1,
            PageSize: 100,
          }),
        ]);

        if (cancelled) {
          return;
        }

        const availableById = new Map(
          providersResult.Items.map((item) => [item.Id, item]),
        );
        for (const provider of group.Providers) {
          if (!availableById.has(provider.Id)) {
            availableById.set(provider.Id, {
              Id: provider.Id,
              Name: provider.Name,
              ProviderType: provider.Type,
              ProviderTypeLabel: String(provider.Type),
              IsActive: provider.IsActive,
            });
          }
        }

        setProviders([...availableById.values()]);
        setUsers(usersResult.Items);
        setFormState({
          Name: group.Name,
          ProviderIds: group.Providers.map((provider) => provider.Id),
          ManagerUserId: group.ManagerUserId,
        });
        setFormKey((current) => current + 1);
      } catch (loadError) {
        if (!cancelled) {
          setFeedback(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری اطلاعات گروه ناموفق بود.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadData();

    return () => {
      cancelled = true;
    };
  }, [isOpen, groupId]);

  if (!isOpen || groupId === null) {
    return null;
  }

  const validateForm = (): FieldErrors => {
    const errors: FieldErrors = {};
    const name = getScalar(formState.Name).trim();
    const providerIds = getSelectedIds(formState.ProviderIds);
    const managerUserId = getNumber(formState.ManagerUserId);

    if (!name) {
      errors.Name = "این فیلد اجباری می‌باشد";
    }
    if (providerIds.length === 0) {
      errors.ProviderIds = "حداقل یک تأمین‌کننده انتخاب کنید.";
    }
    if (!Number.isFinite(managerUserId) || managerUserId <= 0) {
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

    const result = await new UpdatePeopleGroupService(new HttpClient()).Update({
      Id: groupId,
      Name: getScalar(formState.Name).trim(),
      ProviderIds: getSelectedIds(formState.ProviderIds),
      ManagerUserId: getNumber(formState.ManagerUserId),
      IsActive: isActive,
    });

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    onUpdated();
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[2px]"
        aria-label="بستن"
        onClick={handleClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="ویرایش گروه"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">ویرایش گروه</h2>
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        {isLoading ? (
          <p className="py-10 text-center text-sm text-muted">
            در حال بارگذاری اطلاعات گروه...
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
                <DropDownField
                  label="مسئول گروه"
                  name="ManagerUserId"
                  placeholder="انتخاب مسئول گروه"
                  options={users.map((user) => ({
                    id: user.Id,
                    name: formatUserLabel(user),
                  }))}
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.ManagerUserId ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.ManagerUserId}
                  </span>
                ) : null}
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
                ذخیره تغییرات
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
