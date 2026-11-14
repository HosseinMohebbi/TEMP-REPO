"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { GetUserService } from "@/Application/Users/Services/GetUserService";
import { UpdateUserService } from "@/Application/Users/Services/UpdateUserService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type EditUserModalProps = {
  isOpen: boolean;
  userId: number | null;
  onClose: () => void;
  onUpdated: () => void;
};

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-white";

export function EditUserModal({
  isOpen,
  userId,
  onClose,
  onUpdated,
}: EditUserModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    if (!isOpen || userId === null) {
      return;
    }

    let cancelled = false;

    const loadUser = async () => {
      setIsLoading(true);
      setFeedback(null);

      try {
        const user = await new GetUserService(new HttpClient()).GetById(userId);
        if (cancelled) {
          return;
        }

        setFirstName(user.FirstName);
        setLastName(user.LastName);
        setNationalId(user.NationalId);
        setPhoneNumber(user.PhoneNumber);
        setUserName(user.UserName);
        setEmail("");
      } catch (error) {
        if (!cancelled) {
          setFeedback(
            error instanceof Error
              ? error.message
              : "بارگذاری اطلاعات کاربر ناموفق بود.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadUser();

    return () => {
      cancelled = true;
    };
  }, [isOpen, userId]);

  if (!isOpen || userId === null) {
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

    const result = await new UpdateUserService(new HttpClient()).Update({
      Id: userId,
      Name: firstName.trim(),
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
        aria-label="ویرایش کاربر"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">ویرایش کاربر</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        {isLoading ? (
          <p className="py-10 text-center text-sm text-muted">
            در حال بارگذاری اطلاعات کاربر...
          </p>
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
                  placeholder="در صورت عدم تغییر خالی بگذارید"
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
