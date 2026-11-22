"use client";

import { useState } from "react";
import { GroupRegistrationNoticeModal } from "@/Presentation/components/GroupRegistrationNoticeModal";

type GroupPathEntryButtonProps = {
  label: string;
  className?: string;
};

export function GroupPathEntryButton({
  label,
  className,
}: GroupPathEntryButtonProps) {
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

      <GroupRegistrationNoticeModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
