"use client";

import { useState } from "react";
import { DonorRegisterModal } from "@/Presentation/components/DonorRegisterModal";

type DonorPathEntryButtonProps = {
  label: string;
  className?: string;
};

export function DonorPathEntryButton({
  label,
  className,
}: DonorPathEntryButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={className}
      >
        {label}
      </button>

      <DonorRegisterModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
