"use client";

import { Package } from "lucide-react";

type WalletAllowedProductsButtonProps = {
  onClick: () => void;
  disabled?: boolean;
};

const WalletAllowedProductsButton = ({
  onClick,
  disabled = false,
}: WalletAllowedProductsButtonProps) => {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand/40 bg-white px-4 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Package className="size-4" aria-hidden strokeWidth={2} />
      مدیریت کالاهای ارائه‌شده
    </button>
  );
};

export default WalletAllowedProductsButton;
