"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";

type DropDownOption = {
  name: string;
  id: number | boolean;
};

type DropDownFieldProps = {
  label: string;
  name: string;
  placeholder: string;
  options: DropDownOption[];
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  className?: string;
  secondName?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
  showError?: boolean;
};

const isNestedRecord = (
  value: CreateProductFormDataValue | undefined,
): value is Record<string, string | number | number[]> =>
  value != null && typeof value === "object" && !Array.isArray(value);

const getFieldValue = (
  state: CreateProductFormData,
  name: string,
  secondName?: string,
): string | number | boolean => {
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

  if (raw != null && typeof raw === "object") {
    return "";
  }

  return raw ?? "";
};

const parseOptionValue = (
  rawValue: string,
  options: DropDownOption[],
): string | number | boolean => {
  if (rawValue === "") {
    return "";
  }

  const matched = options.find((option) => String(option.id) === rawValue);
  if (matched) {
    return matched.id;
  }

  return Number(rawValue);
};

const DropDownField = ({
  label,
  name,
  placeholder,
  options,
  state,
  setter,
  className,
  secondName,
  required = false,
  disabled = false,
  validationMessage,
  showError = false,
}: DropDownFieldProps) => {
  const [touched, setTouched] = useState(false);
  const value = getFieldValue(state, name, secondName);
  const isEmpty = value === "" || value === null || value === undefined;
  const isInvalid = required && isEmpty;
  const showValidation = (touched || showError) && isInvalid;

  return (
    <label className={`flex w-full flex-col gap-1.5 ${className ?? ""}`}>
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      <select
        name={secondName ? `${name}.${secondName}` : name}
        value={value === "" ? "" : String(value)}
        required={required}
        disabled={disabled}
        aria-invalid={showValidation}
        onBlur={() => {
          setTouched(true);
        }}
        onChange={(event) => {
          setTouched(true);
          const nextValue = parseOptionValue(event.target.value, options);

          setter((prev) => {
            if (secondName) {
              const existing = prev[name];
              const nested = isNestedRecord(existing) ? existing : {};

              return {
                ...prev,
                [name]: {
                  ...nested,
                  [secondName]: nextValue as string | number,
                },
              };
            }

            return {
              ...prev,
              [name]: nextValue,
            };
          });
        }}
        className="w-full appearance-none rounded-lg border border-border bg-white bg-[length:1rem] bg-[left_0.85rem_center] bg-no-repeat px-3.5 py-2.5 pe-3 ps-10 text-sm text-foreground outline-none transition-colors focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={String(option.id)} value={String(option.id)}>
            {option.name}
          </option>
        ))}
      </select>
      {showValidation && validationMessage ? (
        <span className="text-xs text-red-500">{validationMessage}</span>
      ) : null}
    </label>
  );
};

export default DropDownField;
