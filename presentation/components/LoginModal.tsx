"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn, X } from "lucide-react";
import { resolvePostLoginPath } from "@/Application/Auth/Utils/session";
import { loginAction } from "@/app/Actions/LoginAction";
import { DonorRegisterModal } from "@/presentation/components/DonorRegisterModal";

type LoginModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type LoginFormProps = {
  onClose: () => void;
  onOpenRegister: () => void;
};

function LoginForm({ onClose, onOpenRegister }: LoginFormProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
    if (!username.trim() || !password) {
      setFeedback("نام کاربری و رمز عبور الزامی است.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await loginAction({
        Username: username.trim(),
        Password: password,
      });
      setFeedback(result.Message);

      if (result.Success) {
        const redirectTo = result.data?.accessToken
          ? resolvePostLoginPath(result.data.accessToken)
          : null;

        if (!redirectTo) {
          setFeedback("نقش شما به پنلی در سامانه متصل نیست.");
          return;
        }

        onClose();
        router.replace(redirectTo);
        router.refresh();
      }
    } catch (error) {
      console.error("Login failed:", error);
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
          onSubmit={(event) => {
            event.preventDefault();
            handleLogin();
          }}
        >
          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-foreground">
              نام کاربری{" "}
              <span className="text-red-500" aria-hidden>
                *
              </span>
              <input
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="نام کاربری خود را وارد کنید"
                className="mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm font-normal text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand"
              />
            </label>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-foreground">
              رمز عبور{" "}
              <span className="text-red-500" aria-hidden>
                *
              </span>
              <div className="relative mt-1.5">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="رمز عبور خود را وارد کنید"
                  className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 pe-16 text-sm font-normal text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute inset-y-0 end-0 cursor-pointer px-3 text-sm font-normal text-muted transition-colors hover:text-brand"
                >
                  {showPassword ? "مخفی" : "نمایش"}
                </button>
              </div>
            </label>
          </div>

          {feedback ? (
            <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm leading-6 text-brand">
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
              ورود به حساب کاربری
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

        <p className="mt-5 text-center text-xs leading-6 text-muted">
          اتصال به سامانه احراز هویت در نسخه عملیاتی انجام می‌شود.
        </p>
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
