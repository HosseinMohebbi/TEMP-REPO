"use client";

import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { LoginModal } from "@/Presentation/components/LoginModal";

export function LoginEntryButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-2 text-xs font-medium text-white/95 transition-colors hover:text-white sm:gap-1 sm:px-3 sm:text-sm cursor-pointer"
      >
        ورود / عضویت
        <ChevronLeft className="size-3.5 sm:size-4" aria-hidden strokeWidth={1.8} />
      </button>

      <LoginModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
