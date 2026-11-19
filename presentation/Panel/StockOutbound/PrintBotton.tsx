import type { ButtonHTMLAttributes } from "react";

type PrintBottonProps = {
  label?: string;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const PrintBotton = ({
  label = "چاپ / ذخیره PDF",
  className = "",
  type = "button",
  ...props
}: PrintBottonProps) => {
  return (
    <button
      type={type}
      className={`inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {label}
    </button>
  );
};

export default PrintBotton;
