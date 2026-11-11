"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn, X } from "lucide-react";
import { LoginService } from "@/Application/Auth/Services/LoginService";
import {
  resolvePostLoginPath,
  saveAccessTokenSession,
} from "@/Application/Auth/Utils/session";
import { HttpClient } from "@/Infrastructure/Http/HttpClient";
import { DonorRegisterModal } from "./DonorRegisterModal";

type LoginModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDonorRegisterOpen, setIsDonorRegisterOpen] = useState(false);

  useEffect(() => {
    if (!isOpen || isDonorRegisterOpen) {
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
  }, [isOpen, isDonorRegisterOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setUsername("");
      setPassword("");
      setShowPassword(false);
      setFeedback(null);
      setIsSubmitting(false);
      setIsDonorRegisterOpen(false);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleLogin = async () => {
    if (!username.trim() || !password) {
      setFeedback("نام کاربری و رمز عبور الزامی است.");
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const result = await new LoginService(new HttpClient()).Login({
        Username: username.trim(),
        Password: password,
      });

      if (!result.Success || !result.Data?.accessToken) {
        setFeedback(result.Message);
        return;
      }

      await saveAccessTokenSession(result.Data.accessToken);

      const panelPath = resolvePostLoginPath(result.Data.accessToken);
      if (!panelPath) {
        setFeedback("نقش کاربری برای ورود به پنل یافت نشد.");
        return;
      }

      onClose();
      router.push(panelPath);
    } catch {
      setFeedback("خطا در برقراری ارتباط با سرور.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseAll = () => {
    setIsDonorRegisterOpen(false);
    onClose();
  };

  return (
    <>
      {!isDonorRegisterOpen ? (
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
                  onClick={() => setIsDonorRegisterOpen(true)}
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
      ) : null}

      <DonorRegisterModal
        isOpen={isDonorRegisterOpen}
        onClose={handleCloseAll}
      />
    </>
  );
}
