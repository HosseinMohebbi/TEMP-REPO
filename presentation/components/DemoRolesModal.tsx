"use client";

import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Heart,
  Info,
  Package,
  RotateCcw,
  Settings,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  demoRolesContent,
  type DemoRoleIconName,
} from "@/Domain/Contents/DemoRolesContent";

type DemoRolesModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const roleIcons = {
  users: Users,
  heart: Heart,
  chart: BarChart3,
  settings: Settings,
  package: Package,
} as const satisfies Record<DemoRoleIconName, LucideIcon>;

export function DemoRolesModal({ isOpen, onClose }: DemoRolesModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [resetFeedback, setResetFeedback] = useState<string | null>(null);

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

  useEffect(() => {
    if (!isOpen) {
      setResetFeedback(null);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleReset = () => {
    setResetFeedback("داده‌های آزمایشی بازنشانی شد.");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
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
        aria-labelledby="demo-roles-title"
        tabIndex={-1}
        className="relative z-10 flex max-h-[min(92vh,44rem)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl outline-none"
      >
        <div className="shrink-0 border-b border-border px-5 py-4 sm:px-6 sm:py-5">
          <div className="mb-2 flex items-start justify-between gap-3">
            <h2
              id="demo-roles-title"
              className="text-lg font-bold text-brand sm:text-xl"
            >
              {demoRolesContent.title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
              aria-label="بستن"
            >
              <X className="size-5" aria-hidden strokeWidth={1.8} />
            </button>
          </div>
          <p className="text-sm leading-7 text-muted">
            {demoRolesContent.subtitle}
          </p>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
          <div className="grid gap-3 sm:grid-cols-2">
            {demoRolesContent.items.map((item) => {
              const Icon = roleIcons[item.icon];

              return (
                <button
                  key={item.id}
                  type="button"
                  className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-surface/60 p-4 text-start transition-colors hover:border-brand/30 hover:bg-brand-soft/50"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Icon className="size-5" aria-hidden strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="mb-1 block text-sm font-bold text-foreground">
                      {item.title}
                    </span>
                    <span className="block text-xs leading-6 text-muted sm:text-sm sm:leading-7">
                      {item.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-brand-soft px-3.5 py-3 text-sm leading-7 text-brand">
            <Info
              className="mt-0.5 size-4 shrink-0"
              aria-hidden
              strokeWidth={1.8}
            />
            <p>{demoRolesContent.info}</p>
          </div>

          {resetFeedback ? (
            <p className="mt-3 rounded-xl bg-surface px-3 py-2 text-sm leading-6 text-muted">
              {resetFeedback}
            </p>
          ) : null}

          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            <RotateCcw className="size-4" aria-hidden strokeWidth={1.8} />
            {demoRolesContent.resetLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
