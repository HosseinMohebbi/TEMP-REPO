"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn, X } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { TokenService } from "@/Application/Auth/Services/TokenService";
import { loginAction } from "@/app/Actions/LoginAction";
import { DonorRegisterModal } from "@/Presentation/components/DonorRegisterModal";
import InputField from "@/Presentation/Panel/ui/InputField";
import PasswordInputField from "@/Presentation/Panel/ui/PasswordInputField";

type LoginModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type LoginFormProps = {
  onClose: () => void;
  onOpenRegister: () => void;
};

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

function LoginForm({ onClose, onOpenRegister }: LoginFormProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>({
    Username: "",
    Password: "",
  });
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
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
  }, [onClose]);

  const handleLogin = async () => {
    const username = getScalar(formState.Username).trim();
    const password = getScalar(formState.Password);
    const nextUsernameError = !username ? "این فیلد اجباری می‌باشد" : null;
    const nextPasswordError = !password ? "این فیلد اجباری می‌باشد" : null;

    setUsernameError(nextUsernameError);
    setPasswordError(nextPasswordError);
    setFeedback(null);

    if (nextUsernameError || nextPasswordError) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await loginAction({
        Username: username,
        Password: password,
      });

      if (!result.Success) {
        setFeedback(result.Message);
        return;
      }

      const redirectTo = result.data?.accessToken
        ? new TokenService().ResolvePostLoginPath({
            Token: result.data.accessToken,
          }).PanelPath
        : null;

      if (!redirectTo) {
        setFeedback("نقش شما به پنلی در سامانه متصل نیست.");
        return;
      }

      onClose();
      router.replace(redirectTo);
      router.refresh();
    } catch (error) {
      setFeedback(
        error instanceof Error ? error.message : "ورود با خطا مواجه شد.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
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
        aria-label="ورود / عضویت"
        tabIndex={-1}
        className="relative z-10 w-full max-w-md rounded-2xl bg-white p-5 shadow-xl outline-none sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            ورود / عضویت
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <p className="mb-5 text-sm leading-7 text-muted">
          برای ورود به حساب کاربری، نام کاربری و رمز عبور خود را وارد کنید.
        </p>

        <form
          className="space-y-4"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void handleLogin();
          }}
        >
          <div className="flex w-full flex-col gap-1.5">
            <InputField
              label="نام کاربری"
              name="Username"
              placeholder="نام کاربری خود را وارد کنید"
              state={formState}
              setter={(action) => {
                setFormState(action);
                setUsernameError(null);
                setFeedback(null);
              }}
              required
              validationMessage="این فیلد اجباری می‌باشد"
            />
            {usernameError ? (
              <span className="text-xs text-red-500">{usernameError}</span>
            ) : null}
          </div>

          <div className="flex w-full flex-col gap-1.5">
            <PasswordInputField
              label="رمز عبور"
              name="Password"
              placeholder="رمز عبور خود را وارد کنید"
              state={formState}
              setter={(action) => {
                setFormState(action);
                setPasswordError(null);
                setFeedback(null);
              }}
              required
              validationMessage="این فیلد اجباری می‌باشد"
            />
            {passwordError ? (
              <span className="text-xs text-red-500">{passwordError}</span>
            ) : null}
          </div>

          {feedback ? (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
              {feedback}
            </p>
          ) : null}

          <div className="space-y-2.5 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
            >
              <LogIn className="size-4" aria-hidden strokeWidth={1.8} />
              {isSubmitting ? "در حال ورود..." : "ورود به حساب کاربری"}
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={onOpenRegister}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-4 py-3 text-sm font-medium text-brand transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-70"
            >
              ثبت‌نام
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [isDonorRegisterOpen, setIsDonorRegisterOpen] = useState(false);

  const handleClose = () => {
    setIsDonorRegisterOpen(false);
    onClose();
  };

  const handleCloseAll = () => {
    setIsDonorRegisterOpen(false);
    onClose();
  };

  return (
    <>
      {isOpen && !isDonorRegisterOpen ? (
        <LoginForm
          onClose={handleClose}
          onOpenRegister={() => setIsDonorRegisterOpen(true)}
        />
      ) : null}

      <DonorRegisterModal
        isOpen={isDonorRegisterOpen}
        onClose={handleCloseAll}
      />
    </>
  );
}
