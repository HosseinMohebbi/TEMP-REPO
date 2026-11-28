"use client";

import { useRouter } from "next/navigation";

type ReturnButtonProps = {
  className?: string;
  label?: string;
};

const ReturnButton = ({
  className = "",
  label = "بازگشت به حواله‌های خروج",
}: ReturnButtonProps) => {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        router.back();
      }}
      className={`inline-flex h-11 cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-5 text-sm font-bold text-[#076159] transition-colors hover:bg-surface ${className}`}
    >
      {label}
    </button>
  );
};

export default ReturnButton;
