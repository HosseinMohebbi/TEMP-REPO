import type { ButtonHTMLAttributes } from "react";

type PurchaseButtonProps = {
  label?: string;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const PurchaseButton = ({
  label = "ثبت سفارش",
  className = "",
  type = "button",
  ...props
}: PurchaseButtonProps) => {
  return (
    <button
      type={type}
      className={`inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-brand px-6 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {label}
    </button>
  );
};

export default PurchaseButton;
