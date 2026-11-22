"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { DemoRolesModal } from "@/Presentation/components/DemoRolesModal";

export function DemoRolesEntryButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand-soft sm:inline-flex cursor-pointer"
      >
        <Search className="size-4" aria-hidden strokeWidth={1.8} />
        گشت‌وگذار در پنل‌ها
      </button>

      <DemoRolesModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
