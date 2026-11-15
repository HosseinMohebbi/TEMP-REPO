import type { Dispatch, SetStateAction } from "react";

type TextAreaFieldProps = {
  label: string;
  name: string;
  placeholder: string;
  state: string;
  setter: Dispatch<SetStateAction<string>>;
  className?: string;
  secondName?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
  min?: number;
  max?: number;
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
  min,
  max,
}: TextAreaFieldProps) => {
  const isEmpty = state.trim() === "";
  const length = state.length;
  const isRequiredInvalid = required && isEmpty;
  const isMinInvalid = min != null && !isEmpty && length < min;
  const isMaxInvalid = max != null && length > max;
  const isInvalid = isRequiredInvalid || isMinInvalid || isMaxInvalid;

  return (
    <label className={className}>
      <span>
        {label}
        {required ? " *" : null}
      </span>
      {secondName ? <span>{secondName}</span> : null}
      <textarea
        name={name}
        placeholder={placeholder}
        value={state}
        required={required}
        disabled={disabled}
        minLength={min}
        maxLength={max}
        aria-invalid={isInvalid}
        onChange={(event) => setter(event.target.value)}
      />
      {isInvalid && validationMessage ? <span>{validationMessage}</span> : null}
    </label>
  );
};

export default TextAreaField;
