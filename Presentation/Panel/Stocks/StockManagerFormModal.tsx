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
import {
  dateInputToIso,
  isEndBeforeStart,
  isoToDateInput,
} from "@/Application/utils/date";
import { PersianDateInput } from "@/Presentation/components/PersianDateInput";
import UserPickerButton from "@/Presentation/Panel/ui/UserPicker/UserPickerButton";
import UserPickerModal from "@/Presentation/Panel/ui/UserPicker/UserPickerModal";

type StockManagerFormModalProps = {
  isOpen: boolean;
  mode: "create" | "edit";
  roleLabel: string;
  replaceExisting?: boolean;
  initialUserId?: number | null;
  initialStartAt?: string | null;
  initialEndAt?: string | null;
  onClose: () => void;
  onSubmit: (input: {
    UserId: number;
    StartAt: string;
    EndAt: string | null;
  }) => Promise<string | null>;
};

type FieldName = "UserId" | "StartAt" | "EndAt";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMPTY_FORM: CreateProductFormData = {
  UserId: [],
};

function getSelectedIds(
  value: CreateProductFormData[string] | undefined,
): number[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is number => typeof item === "number");
}

const dateFieldClassName =
  "mt-0 w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70";

export function StockManagerFormModal({
  isOpen,
  mode,
  roleLabel,
  replaceExisting = false,
  initialUserId = null,
  initialStartAt = null,
  initialEndAt = null,
  onClose,
  onSubmit,
}: StockManagerFormModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [startAt, setStartAt] = useState("");
  const [endAt, setEndAt] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [isUserPickerOpen, setIsUserPickerOpen] = useState(false);

  const title =
    mode === "create"
      ? replaceExisting
        ? `تغییر ${roleLabel}`
        : `ثبت ${roleLabel} جدید`
      : `ویرایش ${roleLabel}`;

  const setFormStateWithErrorClear: Dispatch<
    SetStateAction<CreateProductFormData>
  > = (action) => {
    setFormState((previous) => {
      const next = typeof action === "function" ? action(previous) : action;

      if (next.UserId !== previous.UserId) {
        setFieldErrors((current) => {
          if (!current.UserId) {
            return current;
          }
          const updated = { ...current };
          delete updated.UserId;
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
        event.stopImmediatePropagation();
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setFormState({
      UserId: initialUserId ? [initialUserId] : [],
    });
    setStartAt(isoToDateInput(initialStartAt));
    setEndAt(isoToDateInput(initialEndAt));
    setFieldErrors({});
    setFeedback(null);
    setIsSuccess(false);
    setIsSubmitting(false);
    setIsUserPickerOpen(false);
    setFormKey((current) => current + 1);
  }, [isOpen, mode, initialUserId, initialStartAt, initialEndAt]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async () => {
    const selectedUserIds = getSelectedIds(formState.UserId);
    const errors: FieldErrors = {};

    if (mode === "create" && selectedUserIds.length === 0) {
      errors.UserId = "این فیلد اجباری می‌باشد";
    }

    if (!startAt) {
      errors.StartAt = "این فیلد اجباری می‌باشد";
    }

    if (isEndBeforeStart(startAt, endAt || null)) {
      errors.EndAt = "تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormKey((current) => current + 1);
      setIsSuccess(false);
      setFeedback(null);
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    setFieldErrors({});
    setIsSuccess(false);

    const errorMessage = await onSubmit({
      UserId: selectedUserIds[0] ?? initialUserId ?? 0,
      StartAt: dateInputToIso(startAt),
      EndAt: endAt ? dateInputToIso(endAt) : null,
    });

    setIsSubmitting(false);

    if (errorMessage) {
      setFeedback(errorMessage);
      return;
    }

    setIsSuccess(true);
    setFeedback(
      mode === "create"
        ? replaceExisting
          ? `${roleLabel} با موفقیت تغییر کرد.`
          : `${roleLabel} با موفقیت ثبت شد.`
        : `اطلاعات ${roleLabel} با موفقیت به‌روزرسانی شد.`,
    );

    window.setTimeout(() => {
      onClose();
    }, 700);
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
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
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
          <div key={formKey} className="space-y-4">
            {mode === "create" && replaceExisting ? (
              <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs leading-6 text-amber-800">
                فقط یک {roleLabel} می‌تواند فعال باشد. با ثبت فرد جدید،{" "}
                {roleLabel} قبلی حذف و فرد انتخاب‌شده جایگزین می‌شود.
              </p>
            ) : null}

            {mode === "create" ? (
              <div className="flex w-full flex-col gap-1.5">
                <UserPickerButton
                  label={`نام و نام خانوادگی ${roleLabel}`}
                  count={getSelectedIds(formState.UserId).length}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                  showValidation={Boolean(fieldErrors.UserId)}
                  onClick={() => setIsUserPickerOpen(true)}
                />
                {fieldErrors.UserId ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.UserId}
                  </span>
                ) : null}
                <UserPickerModal
                  isOpen={isUserPickerOpen}
                  onClose={() => setIsUserPickerOpen(false)}
                  label={`نام و نام خانوادگی ${roleLabel}`}
                  name="UserId"
                  state={formState}
                  setter={setFormStateWithErrorClear}
                  required
                  validationMessage="این فیلد اجباری می‌باشد"
                  single
                />
              </div>
            ) : null}

            <div className="flex w-full flex-col gap-1.5">
              <label className="flex w-full flex-col gap-1.5">
                <span className="text-sm font-medium text-foreground">
                  تاریخ شروع مسئولیت <span className="text-red-500">*</span>
                </span>
                <PersianDateInput
                  value={startAt}
                  onChange={(value) => {
                    setStartAt(value);
                    setFieldErrors((current) => {
                      if (!current.StartAt) {
                        return current;
                      }
                      const updated = { ...current };
                      delete updated.StartAt;
                      return updated;
                    });
                  }}
                  className={dateFieldClassName}
                  placeholder="انتخاب تاریخ شروع"
                />
              </label>
              {fieldErrors.StartAt ? (
                <span className="text-xs text-red-500">
                  {fieldErrors.StartAt}
                </span>
              ) : null}
            </div>

            <div className="flex w-full flex-col gap-1.5">
              <label className="flex w-full flex-col gap-1.5">
                <span className="text-sm font-medium text-foreground">
                  تاریخ پایان مسئولیت
                </span>
                <PersianDateInput
                  value={endAt}
                  onChange={(value) => {
                    setEndAt(value);
                    setFieldErrors((current) => {
                      if (!current.EndAt) {
                        return current;
                      }
                      const updated = { ...current };
                      delete updated.EndAt;
                      return updated;
                    });
                  }}
                  className={dateFieldClassName}
                  placeholder="انتخاب تاریخ پایان (اختیاری)"
                />
              </label>
              {fieldErrors.EndAt ? (
                <span className="text-xs text-red-500">{fieldErrors.EndAt}</span>
              ) : null}
            </div>
          </div>

          {feedback ? (
            <p
              className={`rounded-xl px-3 py-2 text-sm leading-6 ${
                isSuccess
                  ? "bg-brand-soft text-brand"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {feedback}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:items-center sm:justify-start">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              ثبت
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
