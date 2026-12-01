"use client";

import {
  useState,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import {
  dateInputToIso,
  isEndBeforeStart,
} from "@/Application/utils/date";
import { PersianDateInput } from "@/Presentation/components/PersianDateInput";
import InputField from "@/Presentation/Panel/ui/InputField";

export type GroupCreditAllocateFormValues = {
  Amount: number;
  StartsAt: string;
  EndsAt: string;
};

type GroupCreditAllocateFormProps = {
  isSubmitting: boolean;
  feedback: string | null;
  onCancel: () => void;
  onSubmit: (values: GroupCreditAllocateFormValues) => Promise<void>;
};

type FieldName = "Amount" | "StartsAt" | "EndsAt";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMPTY_FORM: CreateProductFormData = {
  Amount: "",
};

const dateFieldClassName =
  "mt-0 w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70";

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

export function GroupCreditAllocateForm({
  isSubmitting,
  feedback,
  onCancel,
  onSubmit,
}: GroupCreditAllocateFormProps) {
  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formKey, setFormKey] = useState(0);

  const setFormStateWithErrorClear: Dispatch<
    SetStateAction<CreateProductFormData>
  > = (action) => {
    setFormState((previous) => {
      const nextRaw = typeof action === "function" ? action(previous) : action;
      const next: CreateProductFormData = {
        ...nextRaw,
        Amount:
          typeof nextRaw.Amount === "string" ||
          typeof nextRaw.Amount === "number"
            ? String(nextRaw.Amount).replace(/[^\d]/g, "")
            : "",
      };

      if (next.Amount !== previous.Amount) {
        setFieldErrors((current) => {
          if (!current.Amount) {
            return current;
          }
          const updated = { ...current };
          delete updated.Amount;
          return updated;
        });
      }

      return next;
    });
  };

  const validateForm = (): FieldErrors => {
    const errors: FieldErrors = {};
    const amountText = getScalar(formState.Amount).trim();
    const amount = Number(amountText);

    if (!amountText) {
      errors.Amount = "این فیلد اجباری می‌باشد";
    } else if (!Number.isFinite(amount) || amount <= 0) {
      errors.Amount = "مبلغ اعتبار باید عددی بزرگ‌تر از صفر باشد.";
    }

    if (!startsAt) {
      errors.StartsAt = "این فیلد اجباری می‌باشد";
    }

    if (!endsAt) {
      errors.EndsAt = "این فیلد اجباری می‌باشد";
    } else if (startsAt && isEndBeforeStart(startsAt, endsAt)) {
      errors.EndsAt = "تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.";
    }

    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const clientErrors = validateForm();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setFormKey((current) => current + 1);
      return;
    }

    await onSubmit({
      Amount: Number(getScalar(formState.Amount).trim()),
      StartsAt: dateInputToIso(startsAt),
      EndsAt: dateInputToIso(endsAt),
    });
  };

  return (
    <form
      className="space-y-4 rounded-xl border border-border bg-white p-4"
      noValidate
      onSubmit={(event) => {
        void handleSubmit(event);
      }}
    >
      <div key={formKey} className="grid gap-4 sm:grid-cols-2">
        <div className="flex w-full flex-col gap-1.5">
          <InputField
            label="مبلغ اعتبار (تومان)"
            name="Amount"
            placeholder="مثلاً ۱۰۰۰۰۰۰۰۰"
            state={formState}
            setter={setFormStateWithErrorClear}
            required
            validationMessage="این فیلد اجباری می‌باشد"
            validationFunction={(value) => {
              const parsed = Number(value);
              return Number.isFinite(parsed) && parsed > 0;
            }}
          />
          {fieldErrors.Amount ? (
            <span className="text-xs text-red-500">{fieldErrors.Amount}</span>
          ) : null}
        </div>

        <div className="flex w-full flex-col gap-1.5">
          <label className="flex w-full flex-col gap-1.5">
            <span className="text-sm font-medium text-foreground">
              تاریخ شروع اعتبار <span className="text-red-500">*</span>
            </span>
            <PersianDateInput
              value={startsAt}
              onChange={(value) => {
                setStartsAt(value);
                setFieldErrors((current) => {
                  if (!current.StartsAt) {
                    return current;
                  }
                  const updated = { ...current };
                  delete updated.StartsAt;
                  return updated;
                });
              }}
              className={dateFieldClassName}
              placeholder="انتخاب از تقویم شمسی"
              disabled={isSubmitting}
            />
          </label>
          {fieldErrors.StartsAt ? (
            <span className="text-xs text-red-500">{fieldErrors.StartsAt}</span>
          ) : null}
        </div>

        <div className="flex w-full flex-col gap-1.5 sm:col-span-2 sm:max-w-[calc(50%-0.5rem)]">
          <label className="flex w-full flex-col gap-1.5">
            <span className="text-sm font-medium text-foreground">
              تاریخ پایان اعتبار <span className="text-red-500">*</span>
            </span>
            <PersianDateInput
              value={endsAt}
              onChange={(value) => {
                setEndsAt(value);
                setFieldErrors((current) => {
                  if (!current.EndsAt) {
                    return current;
                  }
                  const updated = { ...current };
                  delete updated.EndsAt;
                  return updated;
                });
              }}
              className={dateFieldClassName}
              placeholder="انتخاب از تقویم شمسی"
              disabled={isSubmitting}
            />
          </label>
          {fieldErrors.EndsAt ? (
            <span className="text-xs text-red-500">{fieldErrors.EndsAt}</span>
          ) : null}
        </div>
      </div>

      {feedback ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
          {feedback}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          ثبت اعتبار
        </button>
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onCancel}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-brand/40 bg-brand-soft/50 px-4 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-70"
        >
          انصراف
        </button>
      </div>
    </form>
  );
}
