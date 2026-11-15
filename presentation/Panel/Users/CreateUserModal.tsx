"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { CreateUserService } from "@/Application/Users/Services/CreateUserService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type CreateUserModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
};

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-white";

export function CreateUserModal({
  isOpen,
  onClose,
  onCreated,
}: CreateUserModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdPassword, setCreatedPassword] = useState<string | null>(null);
  const [createdMessage, setCreatedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isPasswordVisible = Boolean(createdPassword);

  useEffect(() => {
    if (!isOpen) {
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
  }, [isOpen, onClose, isPasswordVisible]);

  useEffect(() => {
    if (!isOpen) {
      setFirstName("");
      setLastName("");
      setNationalId("");
      setPhoneNumber("");
      setUserName("");
      setEmail("");
      setFeedback(null);
      setIsSubmitting(false);
      setCreatedPassword(null);
      setCreatedMessage(null);
      setCopied(false);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async () => {
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !nationalId.trim() ||
      !phoneNumber.trim() ||
      !userName.trim()
    ) {
      setFeedback("لطفاً همه فیلدهای الزامی را تکمیل کنید.");
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const result = await new CreateUserService(new HttpClient()).Create({
      FirstName: firstName.trim(),
      LastName: lastName.trim(),
      NationalId: nationalId.trim(),
      PhoneNumber: phoneNumber.trim(),
      UserName: userName.trim(),
      Email: email.trim() || undefined,
    });

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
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
          onClick={onClose}
        />
      )}

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={
          isPasswordVisible ? "رمز عبور موقت کاربر" : "افزودن کاربر"
        }
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">
            {isPasswordVisible ? "رمز عبور موقت کاربر" : "افزودن کاربر"}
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

        {isPasswordVisible ? (
          <div className="space-y-4">
            <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm leading-6 text-brand">
              {createdMessage}
            </p>

            <div className="rounded-2xl border border-border bg-surface p-4">
              <p className="text-sm font-bold text-foreground">
                رمز عبور موقت
              </p>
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
            onSubmit={(event) => {
              event.preventDefault();
              void handleSubmit();
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-bold text-foreground">
                نام <span className="text-red-500">*</span>
                <input
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  className={fieldClassName}
                />
              </label>
              <label className="block text-sm font-bold text-foreground">
                نام خانوادگی <span className="text-red-500">*</span>
                <input
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  className={fieldClassName}
                />
              </label>
              <label className="block text-sm font-bold text-foreground">
                کد ملی <span className="text-red-500">*</span>
                <input
                  value={nationalId}
                  onChange={(event) => setNationalId(event.target.value)}
                  className={fieldClassName}
                />
              </label>
              <label className="block text-sm font-bold text-foreground">
                شماره تماس <span className="text-red-500">*</span>
                <input
                  value={phoneNumber}
                  onChange={(event) => setPhoneNumber(event.target.value)}
                  className={fieldClassName}
                />
              </label>
              <label className="block text-sm font-bold text-foreground">
                نام کاربری <span className="text-red-500">*</span>
                <input
                  value={userName}
                  onChange={(event) => setUserName(event.target.value)}
                  className={fieldClassName}
                />
              </label>
              <label className="block text-sm font-bold text-foreground">
                ایمیل
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={fieldClassName}
                />
              </label>
            </div>

            {feedback ? (
              <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm leading-6 text-brand">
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
