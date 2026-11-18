"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { ServiceCostCategoriesService } from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type ServiceTariffFormModalProps = {
  isOpen: boolean;
  mode: "create" | "edit";
  tariffId?: number | null;
  initialName?: string;
  initialCost?: number | null;
  onClose: () => void;
  onSaved: (message: string) => void;
};

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-white";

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
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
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
    if (!isOpen) {
      setName("");
      setCost("");
      setFeedback(null);
      setIsSubmitting(false);
      return;
    }

    setName(initialName);
    setCost(
      initialCost != null && Number.isFinite(initialCost)
        ? String(initialCost)
        : "",
    );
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
    const trimmedName = name.trim();
    const trimmedCost = cost.trim();

    if (mode === "create" && !trimmedName) {
      setFeedback("نام تعرفه الزامی است.");
      return;
    }

    if (!trimmedCost) {
      setFeedback("هزینه خدمات به ازای هر قلم الزامی است.");
      return;
    }

    const parsedCost = Number(trimmedCost);
    if (!Number.isFinite(parsedCost) || parsedCost <= 0) {
      setFeedback("هزینه خدمات باید عددی بزرگ‌تر از صفر باشد.");
      return;
    }

    if (mode === "edit" && tariffId == null) {
      setFeedback("تعرفه برای ویرایش یافت نشد.");
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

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
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-4" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        {mode === "create" ? (
          <label className="block text-sm font-bold text-foreground">
            نام تعرفه <span className="text-red-500">*</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="نام تعرفه را وارد کنید"
              className={fieldClassName}
              autoFocus
            />
          </label>
        ) : (
          <div className="rounded-xl bg-surface px-3.5 py-3 text-sm text-foreground">
            <span className="text-muted">تعرفه: </span>
            {toPersianDigits(initialName || "—")}
          </div>
        )}

        <label className="mt-4 block text-sm font-bold text-foreground">
          هزینه خدمات به ازای هر قلم (تومان){" "}
          <span className="text-red-500">*</span>
          <input
            type="text"
            inputMode="numeric"
            value={cost}
            onChange={(event) =>
              setCost(event.target.value.replace(/[^\d.]/g, ""))
            }
            placeholder="مثلاً ۷۰۰۰۰"
            className={fieldClassName}
            autoFocus={mode === "edit"}
          />
        </label>

        {feedback ? (
          <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {feedback}
          </p>
        ) : null}

        <div className="mt-auto flex flex-col-reverse gap-2 pt-6 sm:mt-6 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-brand bg-white px-4 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            انصراف
          </button>
          <button
            type="button"
            onClick={() => {
              void handleSubmit();
            }}
            disabled={isSubmitting}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "در حال ثبت..." : submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
