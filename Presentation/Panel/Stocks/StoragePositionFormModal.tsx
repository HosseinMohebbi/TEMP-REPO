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
import InputField from "@/Presentation/Panel/ui/InputField";

type StoragePositionFormModalProps = {
  isOpen: boolean;
  mode: "create" | "edit";
  initialName?: string;
  onClose: () => void;
  onSubmit: (name: string) => Promise<string | null>;
};

type FieldErrors = Partial<Record<"Name", string>>;

const EMPTY_FORM: CreateProductFormData = {
  Name: "",
};

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

export function StoragePositionFormModal({
  isOpen,
  mode,
  initialName = "",
  onClose,
  onSubmit,
}: StoragePositionFormModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const title =
    mode === "create" ? "افزودن موقعیت جدید" : "ویرایش موقعیت انبارش";

  const setFormStateWithErrorClear: Dispatch<
    SetStateAction<CreateProductFormData>
  > = (action) => {
    setFormState((previous) => {
      const next = typeof action === "function" ? action(previous) : action;

      if (next.Name !== previous.Name) {
        setFieldErrors((current) => {
          if (!current.Name) {
            return current;
          }
          const updated = { ...current };
          delete updated.Name;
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

    setFormState({ Name: initialName });
    setFieldErrors({});
    setFeedback(null);
    setIsSuccess(false);
    setIsSubmitting(false);
    setFormKey((current) => current + 1);
  }, [isOpen, initialName]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async () => {
    const name = getScalar(formState.Name).trim();

    if (!name) {
      setFieldErrors({ Name: "این فیلد اجباری می‌باشد" });
      setFormKey((current) => current + 1);
      setIsSuccess(false);
      setFeedback(null);
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    setFieldErrors({});
    setIsSuccess(false);

    const errorMessage = await onSubmit(name);
    setIsSubmitting(false);

    if (errorMessage) {
      setFeedback(errorMessage);
      return;
    }

    setIsSuccess(true);
    setFeedback(
      mode === "create"
        ? "موقعیت انبارش با موفقیت ثبت شد."
        : "موقعیت انبارش با موفقیت به‌روزرسانی شد.",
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
          <div key={formKey} className="flex w-full flex-col gap-1.5">
            <InputField
              label="نام موقعیت انبارش"
              name="Name"
              placeholder="نام موقعیت انبارش"
              state={formState}
              setter={setFormStateWithErrorClear}
              required
              validationMessage="این فیلد اجباری می‌باشد"
            />
            {fieldErrors.Name ? (
              <span className="text-xs text-red-500">{fieldErrors.Name}</span>
            ) : null}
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
              {mode === "create" ? "ثبت" : "ذخیره"}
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
