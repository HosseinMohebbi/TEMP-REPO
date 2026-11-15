import type { Dispatch, SetStateAction } from "react";

type InputFieldProps = {
  label: string;
  name: string;
  placeholder: string;
  state: string | number;
  setter: Dispatch<SetStateAction<string | number>>;
  className?: string;
  secondName?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
  validationFunction?: (value: string | number) => boolean;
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
  const isEmpty = state === "" || state === null || state === undefined;
  const isRequiredInvalid = required && isEmpty;
  const isCustomInvalid =
    validationFunction != null && !isEmpty
      ? !validationFunction(state)
      : false;
  const isInvalid = isRequiredInvalid || isCustomInvalid;

  return (
    <label className={className}>
      <span>
        {label}
        {required ? " *" : null}
      </span>
      {secondName ? <span>{secondName}</span> : null}
      <input
        type="text"
        name={name}
        placeholder={placeholder}
        value={state}
        required={required}
        disabled={disabled}
        aria-invalid={isInvalid}
        onChange={(event) => setter(event.target.value)}
      />
      {isInvalid && validationMessage ? <span>{validationMessage}</span> : null}
    </label>
  );
};

export default InputField;
