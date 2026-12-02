"use client";

import Link from "next/link";

export type BackToShopButtonProps = {
  label?: string;
  className?: string;
};

const BackToShopButton = ({
  label = "بازگشت به فروشگاه",
  className = "",
}: BackToShopButtonProps) => {
  return (
    <Link
      href="/panel/shop"
      className={`inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-2xl bg-brand-soft px-4 text-sm font-bold text-brand transition-colors hover:bg-brand-soft/80 ${className}`}
    >
      {label}
    </Link>
  );
};

export default BackToShopButton;
