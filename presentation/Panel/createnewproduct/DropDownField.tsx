import type { Dispatch, SetStateAction } from "react";

type DropDownOption = {
  name: string;
  id: number;
};

type DropDownFieldProps = {
  label: string;
  name: string;
  placeholder: string;
  options: DropDownOption[];
  state: string | number;
  setter: Dispatch<SetStateAction<string | number>>;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
};

const DropDownField = ({
  label,
  name,
  placeholder,
  options,
  state,
  setter,
  className,
  required = false,
  disabled = false,
  validationMessage,
}: DropDownFieldProps) => {
  const isEmpty = state === "" || state === null || state === undefined;
  const isInvalid = required && isEmpty;

  return (
    <label className={className}>
      <span>
        {label}
        {required ? " *" : null}
      </span>
      <select
        name={name}
        value={state}
        required={required}
        disabled={disabled}
        aria-invalid={isInvalid}
        onChange={(event) => {
          const value = event.target.value;
          setter(value === "" ? "" : Number(value));
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
      {isInvalid && validationMessage ? <span>{validationMessage}</span> : null}
    </label>
  );
};

export default DropDownField;
