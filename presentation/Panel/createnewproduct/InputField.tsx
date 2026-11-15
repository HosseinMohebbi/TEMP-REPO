import type { Dispatch, SetStateAction } from "react";

type FormDataValue = string | number | Record<string, string | number>;
type FormDataState = Record<string, FormDataValue>;

type InputFieldProps = {
  label: string;
  name: string;
  placeholder: string;
  state: FormDataState;
  setter: Dispatch<SetStateAction<FormDataState>>;
  className?: string;
  secondName?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
  validationFunction?: (value: string | number) => boolean;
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

const InputField = ({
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
}: InputFieldProps) => {
  const value = getFieldValue(state, name, secondName);
  const isEmpty = value === "" || value === null || value === undefined;
  const isRequiredInvalid = required && isEmpty;
  const isCustomInvalid =
    validationFunction != null && !isEmpty
      ? !validationFunction(value)
      : false;
  const isInvalid = isRequiredInvalid || isCustomInvalid;

  return (
    <label className={`flex w-full flex-col gap-1.5 ${className ?? ""}`}>
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      <input
        type="text"
        name={secondName ? `${name}.${secondName}` : name}
        placeholder={placeholder}
        value={value}
        required={required}
        disabled={disabled}
        aria-invalid={isInvalid}
        onChange={(event) => {
          const nextValue = event.target.value;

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
        className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70"
      />
      {isInvalid && validationMessage ? (
        <span className="text-xs text-red-500">{validationMessage}</span>
      ) : null}
    </label>
  );
};

export default InputField;
