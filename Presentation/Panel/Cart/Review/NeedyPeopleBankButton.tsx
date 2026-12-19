"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Users } from "lucide-react";
import NeedyPeopleModal from "./NeedyPeopleModal";

export default function NeedyPeopleBankButton() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
    router.refresh();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
      >
        <Users className="size-4" aria-hidden strokeWidth={1.8} />
        بانک اطلاعاتی دریافت‌کنندگان
      </button>
      {isOpen ? <NeedyPeopleModal isOpen onClose={handleClose} /> : null}
    </>
  );
}
