"use client";

import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { Check, Copy, X } from "lucide-react";
import { ChangePasswordService } from "@/Application/Admin/Services/ChangePasswordService";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import PasswordInputField from "@/Presentation/Panel/ui/PasswordInputField";

type ChangeUserPasswordModalProps = {
  isOpen: boolean;
  userId: number | null;
  userLabel?: string;
  onClose: () => void;
  onChanged?: () => void;
};

const EMPTY_FORM: CreateProductFormData = {
  Password: "",
  ConfirmPassword: "",
};

const PASSWORD_POLICY_MESSAGE =
  "رمز عبور باید حداقل ۸ کاراکتر باشد و شامل حداقل یک حرف کوچک (a-z) و یک حرف بزرگ (A-Z) انگلیسی باشد.";

const PASSWORD_MISMATCH_MESSAGE = "رمز عبور و تکرار آن یکسان نیستند.";

type FieldName = "Password" | "ConfirmPassword";
type FieldErrors = Partial<Record<FieldName, string>>;

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

function isValidPasswordPolicy(password: string): boolean {
  return (
    password.length >= 8 && /[a-z]/.test(password) && /[A-Z]/.test(password)
  );
}

function mapBackendPasswordError(message: string): string {
  const normalized = message.toLowerCase();

  if (
    normalized.includes("passwords must") ||
    normalized.includes("at least 8 characters") ||
    normalized.includes("at least one lowercase") ||
    normalized.includes("at least one uppercase")
  ) {
    return PASSWORD_POLICY_MESSAGE;
  }

  return message;
}

export function ChangeUserPasswordModal({
  isOpen,
  userId,
  userLabel,
  onClose,
  onChanged,
}: ChangeUserPasswordModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formKey, setFormKey] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [changedPassword, setChangedPassword] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isPasswordVisible = Boolean(changedPassword);

  useEffect(() => {
    if (!isOpen) {
      setFormState(EMPTY_FORM);
      setFieldErrors({});
      setFormKey((current) => current + 1);
      setFeedback(null);
      setIsSubmitting(false);
      setChangedPassword(null);
      setSuccessMessage(null);
      setCopied(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isPasswordVisible) {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, isPasswordVisible, onClose]);

  if (!isOpen || userId == null) {
    return null;
  }

  const handleSubmit = async () => {
    const password = getScalar(formState.Password);
    const confirmPassword = getScalar(formState.ConfirmPassword);
    const errors: FieldErrors = {};

    if (!password.trim()) {
      errors.Password = "این فیلد اجباری می‌باشد";
    } else if (!isValidPasswordPolicy(password)) {
      errors.Password = PASSWORD_POLICY_MESSAGE;
    }

    if (!confirmPassword.trim()) {
      errors.ConfirmPassword = "این فیلد اجباری می‌باشد";
    } else if (password !== confirmPassword) {
      errors.ConfirmPassword = PASSWORD_MISMATCH_MESSAGE;
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFeedback(null);
      setFormKey((current) => current + 1);
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    setFieldErrors({});

    const result = await new ChangePasswordService(
      new HttpClient(),
    ).ChangePassword({
      UserId: userId,
      Password: password,
    });

    setIsSubmitting(false);

    if (!result.Success) {
      const mapped = mapBackendPasswordError(result.Message);
      setFieldErrors({ Password: mapped });
      setFeedback(null);
      setFormKey((current) => current + 1);
      return;
    }

    onChanged?.();
    setSuccessMessage(result.Message || "رمز عبور با موفقیت تغییر کرد.");
    setChangedPassword(password);
    setCopied(false);
  };

  const handleCopyPassword = async () => {
    if (!changedPassword) {
      return;
    }

    try {
      await navigator.clipboard.writeText(changedPassword);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const setFormStateSafe: Dispatch<SetStateAction<CreateProductFormData>> = (
    action,
  ) => {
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
    setFeedback(null);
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
          onClick={onClose}
        />
      )}

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="تغییر رمز عبور کاربر"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-foreground">
              {isPasswordVisible
                ? "رمز عبور جدید کاربر"
                : "تغییر رمز عبور کاربر"}
            </h2>
            {userLabel ? (
              <p className="mt-1 text-sm text-muted">{userLabel}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        {isPasswordVisible ? (
          <div className="space-y-4">
            <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm leading-6 text-brand">
              {successMessage}
            </p>

            <div className="rounded-2xl border border-border bg-surface p-4">
              <p className="text-sm font-bold text-foreground">رمز عبور جدید</p>
              <p className="mt-1 text-xs leading-6 text-muted">
                این رمز را کپی کنید؛ پس از بستن این پنجره دیگر نمایش داده
                نمی‌شود.
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                <code
                  dir="ltr"
                  className="block flex-1 break-all rounded-xl bg-white px-3.5 py-3 text-left font-mono text-base tracking-wide text-foreground"
                >
                  {changedPassword}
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
                      <Check
                        className="size-4"
                        aria-hidden
                        strokeWidth={1.8}
                      />
                      کپی شد
                    </>
                  ) : (
                    <>
                      <Copy
                        className="size-4"
                        aria-hidden
                        strokeWidth={1.8}
                      />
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
        ) : (
          <form
            className="space-y-4"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void handleSubmit();
            }}
          >
            <div key={formKey} className="grid gap-4">
              <div className="flex w-full flex-col gap-1.5">
                <PasswordInputField
                  label="رمز عبور جدید"
                  name="Password"
                  placeholder="رمز عبور جدید"
                  state={formState}
                  setter={setFormStateSafe}
                  required
                  validationMessage={
                    !getScalar(formState.Password).trim()
                      ? "این فیلد اجباری می‌باشد"
                      : PASSWORD_POLICY_MESSAGE
                  }
                  validationFunction={(value) =>
                    isValidPasswordPolicy(String(value))
                  }
                />
                {fieldErrors.Password ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.Password}
                  </span>
                ) : null}
              </div>
              <div className="flex w-full flex-col gap-1.5">
                <PasswordInputField
                  label="تکرار رمز عبور"
                  name="ConfirmPassword"
                  placeholder="تکرار رمز عبور"
                  state={formState}
                  setter={setFormStateSafe}
                  required
                  validationMessage={
                    !getScalar(formState.ConfirmPassword).trim()
                      ? "این فیلد اجباری می‌باشد"
                      : PASSWORD_MISMATCH_MESSAGE
                  }
                  validationFunction={(value) =>
                    String(value) === getScalar(formState.Password)
                  }
                />
                {fieldErrors.ConfirmPassword ? (
                  <span className="text-xs text-red-500">
                    {fieldErrors.ConfirmPassword}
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
