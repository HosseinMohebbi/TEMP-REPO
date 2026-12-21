"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";

type TextAreaFieldProps = {
  label: string;
  name: string;
  placeholder: string;
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  className?: string;
  secondName?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
  showError?: boolean;
  min?: number;
  max?: number;
};

const isNestedRecord = (
  value: CreateProductFormDataValue | undefined,
): value is Record<string, string | number | number[]> =>
  value != null && typeof value === "object" && !Array.isArray(value);

const getFieldValue = (
  state: CreateProductFormData,
  name: string,
  secondName?: string,
): string => {
  const raw = state[name];

  if (secondName) {
    if (isNestedRecord(raw)) {
      return String(raw[secondName] ?? "");
    }

    return "";
  }

  if (raw != null && typeof raw === "object") {
    return "";
  }

  return String(raw ?? "");
};

const TextAreaField = ({
  label,
  name,
  placeholder,
  state,
  setter,
  className,
  secondName,
  required = false,
  disabled = false,
  validationMessage,
  showError = false,
  min,
  max,
}: TextAreaFieldProps) => {
  const [touched, setTouched] = useState(false);
  const value = getFieldValue(state, name, secondName);
  const isEmpty = value.trim() === "";
  const length = value.length;
  const isRequiredInvalid = required && isEmpty;
  const isMinInvalid = min != null && !isEmpty && length < min;
  const isMaxInvalid = max != null && length > max;
  const isInvalid = isRequiredInvalid || isMinInvalid || isMaxInvalid;
  const showValidation = (touched || showError) && isInvalid;

  return (
    <label className={`flex w-full flex-col gap-1.5 ${className ?? ""}`}>
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      <textarea
        name={secondName ? `${name}.${secondName}` : name}
        placeholder={placeholder}
        value={value}
        required={required}
        disabled={disabled}
        minLength={min}
        maxLength={max}
        aria-invalid={showValidation}
        onBlur={() => {
          setTouched(true);
        }}
        onChange={(event) => {
          const nextValue = event.target.value;

          setter((prev) => {
            if (secondName) {
              const existing = prev[name];
              const nested = isNestedRecord(existing) ? existing : {};

              return {
                ...prev,
                [name]: {
                  ...nested,
                  [secondName]: nextValue,
                },
              };
            }

            return {
              ...prev,
              [name]: nextValue,
            };
          });
        }}
        rows={4}
        className="min-h-28 w-full resize-y rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70"
      />
      {showValidation && validationMessage ? (
        <span className="text-xs text-red-500">{validationMessage}</span>
      ) : null}
    </label>
  );
};

export default TextAreaField;
