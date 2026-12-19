"use client";

import { useRouter } from "next/navigation";
import { Minus } from "lucide-react";

export type DecreaseProductQuantityButtonProps = {
  href: string;
  disabled?: boolean;
  className?: string;
};

const DecreaseProductQuantityButton = ({
  href,
  disabled = false,
  className = "",
}: DecreaseProductQuantityButtonProps) => {
  const router = useRouter();
  const isDisabled = disabled || !href;

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        aria-label="کاهش تعداد"
        disabled={isDisabled}
        onClick={() => {
          if (isDisabled) {
            return;
          }

          router.push(href);
        }}
        className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Minus className="size-4" strokeWidth={1.8} aria-hidden />
      </button>
    </div>
  );
};

export default DecreaseProductQuantityButton;
