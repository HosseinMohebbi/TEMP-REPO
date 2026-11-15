import type { Dispatch, SetStateAction } from "react";

type DropDownOption = {
  name: string;
  id: number;
};

type FormDataValue = string | number | Record<string, string | number>;
type FormDataState = Record<string, FormDataValue>;

type DropDownFieldProps = {
  label: string;
  name: string;
  placeholder: string;
  options: DropDownOption[];
  state: FormDataState;
  setter: Dispatch<SetStateAction<FormDataState>>;
  className?: string;
  secondName?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
};

const getFieldValue = (
  state: FormDataState,
  name: string,
  secondName?: string,
): string | number => {
  const raw = state[name];

  if (secondName) {
    if (raw != null && typeof raw === "object") {
      return raw[secondName] ?? "";
    }

    return "";
  }

  if (raw != null && typeof raw === "object") {
    return "";
  }

  return raw ?? "";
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
}: DropDownFieldProps) => {
  const value = getFieldValue(state, name, secondName);
  const isEmpty = value === "" || value === null || value === undefined;
  const isInvalid = required && isEmpty;

  return (
    <label className={`flex w-full flex-col gap-1.5 ${className ?? ""}`}>
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      <select
        name={secondName ? `${name}.${secondName}` : name}
        value={value}
        required={required}
        disabled={disabled}
        aria-invalid={isInvalid}
        onChange={(event) => {
          const rawValue = event.target.value;
          const nextValue = rawValue === "" ? "" : Number(rawValue);

          setter((prev) => {
            if (secondName) {
              const existing = prev[name];
              const nested =
                existing != null && typeof existing === "object" ? existing : {};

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
        className="w-full appearance-none rounded-lg border border-border bg-white bg-[length:1rem] bg-[left_0.85rem_center] bg-no-repeat px-3.5 py-2.5 pe-3 ps-10 text-sm text-foreground outline-none transition-colors focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
      {isInvalid && validationMessage ? (
        <span className="text-xs text-red-500">{validationMessage}</span>
      ) : null}
    </label>
  );
};

export default DropDownField;
