"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { CreateProviderModal } from "./CreateProviderModal";

type CreateProviderButtonProps = {
  onCreated?: () => void;
};

export function CreateProviderButton({ onCreated }: CreateProviderButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
      >
        <Plus className="size-4 shrink-0" aria-hidden strokeWidth={2} />
        <span className="text-center">ثبت تأمین‌کننده / خیر جدید</span>
      </button>

      <CreateProviderModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onCreated={() => {
          setIsOpen(false);
          onCreated?.();
        }}
      />
    </>
  );
}
