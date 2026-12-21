"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import InputField from "@/Presentation/Panel/ui/InputField";

export type ProductPriceValues = {
  RealPrice: number;
  OurPrice: number;
};

type ProductPriceModalProps = {
  isOpen: boolean;
  productName: string;
  productId: number | null;
  initialRealPrice?: number | null;
  initialOurPrice?: number | null;
  onClose: () => void;
  onSave: (values: ProductPriceValues) => void;
};

function toDigits(value: number | null | undefined) {
  if (value == null || !Number.isFinite(value)) {
    return "";
  }

  return String(value);
}

function getScalar(value: CreateProductFormData[string] | undefined) {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

export function ProductPriceModal({
  isOpen,
  productName,
  productId,
  initialRealPrice = null,
  initialOurPrice = null,
  onClose,
  onSave,
}: ProductPriceModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<CreateProductFormData>({
    RealPrice: "",
    OurPrice: "",
    PricePercent: "",
  });
  const [feedback, setFeedback] = useState<string | null>(null);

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

    const nextReal = toDigits(initialRealPrice);
    const nextOur = toDigits(initialOurPrice);
    const real = Number(nextReal);
    const our = Number(nextOur);
    const percent =
      real > 0 && our >= 0
        ? String(Math.round((our / real) * 10000) / 100)
        : "";

    setFormState({
      RealPrice: nextReal,
      OurPrice: nextOur,
      PricePercent: percent,
    });
    setFeedback(null);
  }, [isOpen, initialRealPrice, initialOurPrice]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const percentRaw = getScalar(formState.PricePercent);
    const realRaw = getScalar(formState.RealPrice);
    const percentValue = Number(percentRaw);
    const realValue = Number(realRaw);
    const nextOur =
      percentRaw !== "" &&
      realRaw !== "" &&
      Number.isFinite(percentValue) &&
      Number.isFinite(realValue) &&
      realValue > 0 &&
      percentValue >= 0
        ? String(Math.round((realValue * percentValue) / 100))
        : "";

    setFormState((prev) => {
      if (getScalar(prev.OurPrice) === nextOur) {
        return prev;
      }

      return {
        ...prev,
        OurPrice: nextOur,
      };
    });
  }, [isOpen, formState.PricePercent, formState.RealPrice]);

  if (!isOpen || productId == null) {
    return null;
  }

  const handleSave = () => {
    const parsedReal = Number(getScalar(formState.RealPrice));
    const parsedPercent = Number(getScalar(formState.PricePercent));

    if (!Number.isFinite(parsedReal) || parsedReal <= 0) {
      setFeedback("ارزش کالا باید عددی بزرگ‌تر از صفر باشد.");
      return;
    }

    if (!Number.isFinite(parsedPercent) || parsedPercent < 0) {
      setFeedback("درصد ارزش کالا باید عددی بزرگ‌تر یا مساوی صفر باشد.");
      return;
    }

    const parsedOur = Math.round((parsedReal * parsedPercent) / 100);

    onSave({
      RealPrice: parsedReal,
      OurPrice: parsedOur,
    });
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
        aria-label="تعیین / اصلاح ارزش مرجع کالا"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-foreground">
              تعیین / اصلاح ارزش مرجع کالا
            </h2>
            <p className="panel-entity-subtitle">
              {toPersianDigits(productName)}
              {productId ? ` — ${toPersianDigits(productId)}` : ""}
            </p>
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

        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            handleSave();
          }}
        >
          <InputField
            label="ارزش کالا (تومان)"
            name="RealPrice"
            placeholder="مثلاً ۱۹۵۰۰۰"
            state={formState}
            setter={setFormState}
            required
          />

          <div className="grid gap-3 sm:grid-cols-[7.5rem_1fr]">
            <InputField
              label="درصد ارزش کالا"
              name="PricePercent"
              placeholder="٪"
              state={formState}
              setter={setFormState}
              required
            />

            <InputField
              label="قیمت عرضه"
              name="OurPrice"
              placeholder="۰"
              state={formState}
              setter={setFormState}
              readOnly
            />
          </div>

          {feedback ? (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              {feedback}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:items-center sm:justify-start">
            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
            >
              ذخیره ارزش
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
