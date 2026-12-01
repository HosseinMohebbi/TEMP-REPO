"use client";

import { X } from "lucide-react";

type SidebarCloseButtonProps = {
  onToggle: () => void;
};

const SidebarCloseButton = ({ onToggle }: SidebarCloseButtonProps) => {
  return (
    <button
      type="button"
      aria-label="بستن منو"
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/10 sm:hidden"
      onClick={onToggle}
    >
      <X className="size-5" aria-hidden strokeWidth={2} />
    </button>
  );
};

export default SidebarCloseButton;
