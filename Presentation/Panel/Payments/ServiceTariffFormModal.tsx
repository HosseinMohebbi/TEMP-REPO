"use client";

import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { X } from "lucide-react";
import { ServiceCostCategoriesService } from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import InputField from "@/Presentation/Panel/ui/InputField";

type ServiceTariffFormModalProps = {
  isOpen: boolean;
  mode: "create" | "edit";
  tariffId?: number | null;
  initialName?: string;
  initialCost?: number | null;
  onClose: () => void;
  onSaved: (message: string) => void;
};

type FieldName = "Name" | "Cost";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMPTY_FORM: CreateProductFormData = {
  Name: "",
  Cost: "",
};

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

export function ServiceTariffFormModal({
  isOpen,
  mode,
  tariffId = null,
  initialName = "",
  initialCost = null,
  onClose,
  onSaved,
}: ServiceTariffFormModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formKey, setFormKey] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setFormStateWithErrorClear: Dispatch<
    SetStateAction<CreateProductFormData>
  > = (action) => {
    setFormState((previous) => {
      const nextRaw = typeof action === "function" ? action(previous) : action;
      const next: CreateProductFormData = {
        ...nextRaw,
        Cost:
          typeof nextRaw.Cost === "string" || typeof nextRaw.Cost === "number"
            ? String(nextRaw.Cost).replace(/[^\d.]/g, "")
            : "",
      };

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
    setFeedback(null);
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
      return;
    }

    setFormState({
      Name: initialName,
      Cost:
        initialCost != null && Number.isFinite(initialCost)
          ? String(initialCost)
          : "",
    });
    setFieldErrors({});
    setFormKey((current) => current + 1);
    setFeedback(null);
    setIsSubmitting(false);
  }, [isOpen, initialName, initialCost]);

  if (!isOpen) {
    return null;
  }

  const title =
    mode === "create" ? "تعریف تعرفه جدید" : "ثبت هزینه جدید برای تعرفه";
  const submitLabel = mode === "create" ? "ثبت تعرفه" : "ثبت هزینه جدید";

  const handleSubmit = async () => {
    const trimmedName = getScalar(formState.Name).trim();
    const trimmedCost = getScalar(formState.Cost).trim();
    const errors: FieldErrors = {};

    if (mode === "create" && !trimmedName) {
      errors.Name = "این فیلد اجباری می‌باشد";
    }

    if (!trimmedCost) {
      errors.Cost = "این فیلد اجباری می‌باشد";
    } else {
      const parsedCost = Number(trimmedCost);
      if (!Number.isFinite(parsedCost) || parsedCost <= 0) {
        errors.Cost = "هزینه خدمات باید عددی بزرگ‌تر از صفر باشد.";
      }
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormKey((current) => current + 1);
      setFeedback(null);
      return;
    }

    if (mode === "edit" && tariffId == null) {
      setFeedback("تعرفه برای ویرایش یافت نشد.");
      return;
    }

    const parsedCost = Number(trimmedCost);

    setIsSubmitting(true);
    setFeedback(null);
    setFieldErrors({});

    const service = new ServiceCostCategoriesService(new HttpClient());
    const result =
      mode === "create"
        ? await service.Create({ Name: trimmedName, Cost: parsedCost })
        : await service.CreateNewPrice({
            Id: tariffId as number,
            Cost: parsedCost,
          });

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    onSaved(result.Message);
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
        aria-label={title}
        tabIndex={-1}
        className="relative z-10 flex h-[100dvh] w-full max-w-full flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">{title}</h2>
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
          <div key={formKey} className="grid gap-4">
            {mode === "create" ? (
              <div className="flex w-full flex-col gap-1.5">
                <InputField
                  label="نام تعرفه"
                  name="Name"
                  placeholder="نام تعرفه را وارد کنید"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                />
                {fieldErrors.Name ? (
                  <span className="text-xs text-red-500">{fieldErrors.Name}</span>
                ) : null}
              </div>
            ) : (
              <div className="rounded-xl bg-surface px-3.5 py-3 text-sm text-foreground">
                <span className="text-muted">تعرفه: </span>
                {toPersianDigits(initialName || "—")}
              </div>
            )}

            <div className="flex w-full flex-col gap-1.5">
              <InputField
                label="هزینه خدمات به ازای هر قلم (تومان)"
                name="Cost"
                placeholder="مثلاً ۷۰۰۰۰"
                state={formState}
                setter={setFormStateWithErrorClear}
                required
                validationMessage={
                  !getScalar(formState.Cost).trim()
                    ? "این فیلد اجباری می‌باشد"
                    : "هزینه خدمات باید عددی بزرگ‌تر از صفر باشد."
                }
                validationFunction={(value) => {
                  const parsed = Number(String(value).trim());
                  return Number.isFinite(parsed) && parsed > 0;
                }}
              />
              {fieldErrors.Cost ? (
                <span className="text-xs text-red-500">{fieldErrors.Cost}</span>
              ) : null}
            </div>
          </div>

          {feedback ? (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              {feedback}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-start">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "در حال ثبت..." : submitLabel}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-brand bg-white px-4 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
            >
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
