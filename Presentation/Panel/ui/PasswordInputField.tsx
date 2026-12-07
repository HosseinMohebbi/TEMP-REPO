"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";

type PasswordInputFieldProps = {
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
  validationFunction?: (value: string | number) => boolean;
};

const isNestedRecord = (
  value: CreateProductFormDataValue | undefined,
): value is Record<string, string | number | number[]> =>
  value != null && typeof value === "object" && !Array.isArray(value);

const getFieldValue = (
  state: CreateProductFormData,
  name: string,
  secondName?: string,
): string | number => {
  const raw = state[name];

  if (secondName) {
    if (isNestedRecord(raw)) {
      const nested = raw[secondName];
      return typeof nested === "string" || typeof nested === "number"
        ? nested
        : "";
    }

    return "";
  }

  if (typeof raw === "string" || typeof raw === "number") {
    return raw;
  }

  return "";
};

const PasswordInputField = ({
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
  validationFunction,
}: PasswordInputFieldProps) => {
  const [touched, setTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const value = getFieldValue(state, name, secondName);
  const isEmpty = value === "" || value === null || value === undefined;
  const isRequiredInvalid = required && isEmpty;
  const isCustomInvalid =
    validationFunction != null && !isEmpty
      ? !validationFunction(value)
      : false;
  const isInvalid = isRequiredInvalid || isCustomInvalid;
  const showValidation = touched && isInvalid;

  return (
    <label className={`flex w-full flex-col gap-1.5 ${className ?? ""}`}>
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          name={secondName ? `${name}.${secondName}` : name}
          placeholder={placeholder}
          value={value}
          required={required}
          disabled={disabled}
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
          className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 pe-16 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70"
        />
        <button
          type="button"
          onClick={() => setShowPassword((current) => !current)}
          className="absolute inset-y-0 end-0 cursor-pointer px-3 text-sm font-normal text-muted transition-colors hover:text-brand"
        >
          {showPassword ? "مخفی" : "نمایش"}
        </button>
      </div>
      {showValidation && validationMessage ? (
        <span className="text-xs text-red-500">{validationMessage}</span>
      ) : null}
    </label>
  );
};

export default PasswordInputField;
