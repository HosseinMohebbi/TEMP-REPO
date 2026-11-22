import type { ButtonHTMLAttributes } from "react";
import { CartIcon } from "@/presentation/Svgs/CartIcon";

export type AddToCartProps = {
  label?: string;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const AddToCart = ({
  label = "افزودن به سبد خرید",
  className = "",
  type = "button",
  ...props
}: AddToCartProps) => {
  return (
    <button
      type={type}
      className={`inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      <CartIcon className="size-5 text-white" />
      <span>{label}</span>
    </button>
  );
};

export default AddToCart;
