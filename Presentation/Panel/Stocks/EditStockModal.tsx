"use client";

import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { X } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { UpdateStockService } from "@/Application/Stocks/Services/UpdateStockService";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";
import { GetAllUsersService } from "@/Application/Users/Services/GetAllUsersService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";

type EditStockModalProps = {
  isOpen: boolean;
  stockId: number | null;
  initialName: string;
  initialAddress: string;
  initialManagerUserId: number | null;
  onClose: () => void;
  onUpdated: () => void;
};

type FieldName = "Name" | "Address" | "ManagerUserId";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMPTY_FORM: CreateProductFormData = {
  Name: "",
  Address: "",
  ManagerUserId: "",
};

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

export function EditStockModal({
  isOpen,
  stockId,
  initialName,
  initialAddress,
  initialManagerUserId,
  onClose,
  onUpdated,
}: EditStockModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [activeUsers, setActiveUsers] = useState<
    GetAllUsersItemServiceOutputDTO[]
  >([]);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [formKey, setFormKey] = useState(0);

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
    if (!isOpen) {
      setFormState(EMPTY_FORM);
      setActiveUsers([]);
      setFieldErrors({});
      setFeedback(null);
      setIsSubmitting(false);
      setIsLoadingUsers(false);
      setFormKey((current) => current + 1);
      return;
    }

    setFormState({
      Name: initialName,
      Address: initialAddress,
      ManagerUserId: initialManagerUserId ? String(initialManagerUserId) : "",
    });
    setFieldErrors({});
    setFeedback(null);
    setIsSubmitting(false);
    setFormKey((current) => current + 1);

    let cancelled = false;

    const loadUsers = async () => {
      setIsLoadingUsers(true);
      try {
        const result = await new GetAllUsersService(new HttpClient()).GetAll({
          IsActive: true,
          Page: 1,
          PageSize: 200,
        });
        if (!cancelled) {
          setActiveUsers(result.Items);
        }
      } catch {
        if (!cancelled) {
          setActiveUsers([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingUsers(false);
        }
      }
    };

    void loadUsers();

    return () => {
      cancelled = true;
    };
  }, [isOpen, initialName, initialAddress, initialManagerUserId]);

  if (!isOpen || stockId === null) {
    return null;
  }

  const validateForm = (): FieldErrors => {
    const errors: FieldErrors = {};

    if (!getScalar(formState.Name).trim()) {
      errors.Name = "این فیلد اجباری می‌باشد";
    }
    if (!getScalar(formState.Address).trim()) {
      errors.Address = "این فیلد اجباری می‌باشد";
    }
    if (!getScalar(formState.ManagerUserId).trim()) {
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

    const result = await new UpdateStockService(new HttpClient()).Update({
      Id: stockId,
      Name: getScalar(formState.Name).trim(),
      Address: getScalar(formState.Address).trim(),
      ManagerUserId: Number(getScalar(formState.ManagerUserId)),
    });

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    onUpdated();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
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
        aria-label="ویرایش انبار"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">ویرایش انبار</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <form
          className="space-y-4"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit();
          }}
        >
          <div key={formKey} className="space-y-4">
            <div className="flex w-full flex-col gap-1.5">
              <InputField
                label="نام انبار"
                name="Name"
                placeholder="نام انبار"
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
              <TextAreaField
                label="آدرس"
                name="Address"
                placeholder="آدرس"
                state={formState}
                setter={setFormStateWithErrorClear}
                required
                validationMessage="این فیلد اجباری می‌باشد"
              />
              {fieldErrors.Address ? (
                <span className="text-xs text-red-500">
                  {fieldErrors.Address}
                </span>
              ) : null}
            </div>

            <div className="flex w-full flex-col gap-1.5">
              <DropDownField
                label="مدیر انبار"
                name="ManagerUserId"
                placeholder={
                  isLoadingUsers ? "در حال بارگذاری..." : "انتخاب کاربر فعال"
                }
                options={activeUsers.map((user) => ({
                  id: user.Id,
                  name: toPersianDigits(
                    `${user.FirstName} ${user.LastName}`.trim(),
                  ),
                }))}
                state={formState}
                setter={setFormStateWithErrorClear}
                required
                disabled={isLoadingUsers}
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
      </div>
    </div>
  );
}
