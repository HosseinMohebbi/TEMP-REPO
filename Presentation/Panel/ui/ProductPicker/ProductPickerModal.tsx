"use client";

import { useEffect, useRef, type Dispatch, type SetStateAction } from "react";
import { X } from "lucide-react";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import ProductPicker from "./ProductPicker";

type ProductPickerModalProps = {
  isOpen: boolean;
  onClose: () => void;
  label: string;
  name: string;
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  secondName?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
  single?: boolean;
};

const isNestedRecord = (
  value: CreateProductFormDataValue | undefined,
): value is Record<string, string | number | number[]> =>
  value != null && typeof value === "object" && !Array.isArray(value);

const getSelectedIds = (
  state: CreateProductFormData,
  name: string,
  secondName?: string,
): number[] => {
  const raw = state[name];

  if (secondName) {
    if (isNestedRecord(raw)) {
      const nested = raw[secondName];
      return Array.isArray(nested)
        ? nested.filter((item): item is number => typeof item === "number")
        : [];
    }

    return [];
  }

  if (Array.isArray(raw)) {
    return raw.filter((item): item is number => typeof item === "number");
  }

  return [];
};

const setSelectedIds = (
  setter: Dispatch<SetStateAction<CreateProductFormData>>,
  name: string,
  secondName: string | undefined,
  nextIds: number[],
) => {
  setter((prev) => {
    if (secondName) {
      const existing = prev[name];
      const nested = isNestedRecord(existing) ? existing : {};

      return {
        ...prev,
        [name]: {
          ...nested,
          [secondName]: nextIds,
        },
      };
    }

    return {
      ...prev,
      [name]: nextIds,
    };
  });
};

export default function ProductPickerModal({
  isOpen,
  onClose,
  label,
  name,
  state,
  setter,
  secondName,
  required = false,
  disabled = false,
  validationMessage,
  single = false,
}: ProductPickerModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !single || disabled) {
      return;
    }

    const selectedIds = getSelectedIds(state, name, secondName);
    if (selectedIds.length <= 1) {
      return;
    }

    setSelectedIds(setter, name, secondName, [
      selectedIds[selectedIds.length - 1]!,
    ]);
  }, [disabled, isOpen, name, secondName, setter, single, state]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="بستن"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className="relative z-10 flex h-[100dvh] w-full max-w-full flex-col overflow-hidden bg-white shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-2xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
          <h2 className="text-base font-bold text-foreground sm:text-lg">
            {label}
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

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
          <ProductPicker
            label={label}
            name={name}
            state={state}
            setter={setter}
            secondName={secondName}
            required={required}
            disabled={disabled}
            validationMessage={validationMessage}
          />
        </div>

        <div className="flex shrink-0 justify-end border-t border-border px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            تأیید
          </button>
        </div>
      </div>
    </div>
  );
}
