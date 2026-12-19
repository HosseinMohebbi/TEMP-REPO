"use client";

import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";

export type IncreaseProductQuantityButtonProps = {
  href: string;
  disabled?: boolean;
  className?: string;
};

const IncreaseProductQuantityButton = ({
  href,
  disabled = false,
  className = "",
}: IncreaseProductQuantityButtonProps) => {
  const router = useRouter();
  const isDisabled = disabled || !href;

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        aria-label="افزایش تعداد"
        disabled={isDisabled}
        onClick={() => {
          if (isDisabled) {
            return;
          }

          router.push(href);
        }}
        className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus className="size-4" strokeWidth={1.8} aria-hidden />
      </button>
    </div>
  );
};

export default IncreaseProductQuantityButton;
