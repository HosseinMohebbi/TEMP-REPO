"use client";

import { Check } from "lucide-react";

export type CreateOrderButtonProps = {
  label?: string;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
};

const CreateOrderButton = ({
  label = "نهایی کردن سفارش",
  disabled = false,
  className = "",
  onClick,
}: CreateOrderButtonProps) => {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <Check className="size-4" strokeWidth={2.2} aria-hidden />
      <span>{label}</span>
    </button>
  );
};

export default CreateOrderButton;
