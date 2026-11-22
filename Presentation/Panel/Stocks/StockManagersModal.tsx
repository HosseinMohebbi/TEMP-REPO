"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import {
  StockManagersPage,
  type StockManagerRole,
} from "./StockManagersPage";

type StockManagersModalProps = {
  isOpen: boolean;
  stockId: number | null;
  stockName: string;
  role: StockManagerRole;
  onClose: () => void;
  onChanged: () => void;
};

function getRoleLabel(role: StockManagerRole) {
  return role === "storekeeper" ? "انباردار" : "مدیر انبار";
}

export function StockManagersModal({
  isOpen,
  stockId,
  stockName,
  role,
  onClose,
  onChanged,
}: StockManagersModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const roleLabel = getRoleLabel(role);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || stockId === null) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[2px]"
        aria-label="بستن"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`سوابق ${roleLabel}`}
        tabIndex={-1}
        className="relative z-10 flex h-[100dvh] w-full max-w-full flex-col overflow-hidden bg-white shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-5xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-foreground">
              سوابق {roleLabel}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {toPersianDigits(stockName)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain p-4 sm:p-6">
          <StockManagersPage
            stockId={stockId}
            role={role}
            embedded
            onChanged={onChanged}
          />
        </div>
      </div>
    </div>
  );
}
