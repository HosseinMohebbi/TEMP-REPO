import type { ButtonHTMLAttributes, ReactNode } from "react";

type CustomButtonVariant = "primary" | "outline";

type CustomButtonProps = {
  children: ReactNode;
  variant?: CustomButtonVariant;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const VARIANT_CLASS: Record<CustomButtonVariant, string> = {
  primary:
    "border border-brand bg-brand text-white hover:bg-brand-dark hover:border-brand-dark",
  outline:
    "border border-border bg-white text-brand hover:bg-surface",
};

const CustomButton = ({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: CustomButtonProps) => {
  return (
    <button
      type={type}
      className={`inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default CustomButton;
