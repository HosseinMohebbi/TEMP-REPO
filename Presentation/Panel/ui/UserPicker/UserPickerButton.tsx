"use client";

import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type UserPickerButtonProps = {
  label: string;
  count: number;
  onClick: () => void;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  validationMessage?: string;
  showValidation?: boolean;
};

export default function UserPickerButton({
  label,
  count,
  onClick,
  required = false,
  disabled = false,
  className,
  validationMessage,
  showValidation = false,
}: UserPickerButtonProps) {
  return (
    <div className={`flex w-full flex-col gap-1.5 ${className ?? ""}`}>
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-invalid={showValidation}
        className="flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-white px-3.5 py-2.5 text-start text-sm text-foreground outline-none transition-colors hover:border-brand focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70"
      >
        <span className={count > 0 ? "text-foreground" : "text-muted"}>
          {count > 0
            ? `${toPersianDigits(count)} کاربر انتخاب شده`
            : "انتخاب کاربران"}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 shrink-0 text-muted"
          aria-hidden
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      </button>
      {showValidation && validationMessage ? (
        <span className="text-xs text-red-500">{validationMessage}</span>
      ) : null}
    </div>
  );
}
