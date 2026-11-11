"use client";

import { usePathname } from "next/navigation";
import { Menu, UserRound } from "lucide-react";
import { getAdminPageTitle } from "@/Domain/Contents/AdminPanelSideBar";

type AdminHeaderProps = {
  onMenuClick: () => void;
};

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const pathname = usePathname();
  const title = getAdminPageTitle(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-white px-3 sm:h-16 sm:px-5 lg:px-6">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:bg-surface lg:hidden"
          aria-label="باز کردن منو"
        >
          <Menu className="size-5" aria-hidden strokeWidth={1.8} />
        </button>

        <div className="min-w-0">
          <p className="truncate text-xs text-muted sm:text-sm">
            <span className="hidden sm:inline">
              پنل مدیر سامانه
              <span className="mx-1.5 text-border">/</span>
            </span>
            <span className="font-bold text-foreground">{title}</span>
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden text-end sm:block">
          <p className="text-sm font-bold text-foreground">مدیر اجرایی انبار</p>
          <p className="text-xs text-muted">حساب آزمایشی</p>
        </div>
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-soft text-brand sm:size-10">
          <UserRound className="size-4 sm:size-5" aria-hidden strokeWidth={1.8} />
        </span>
      </div>
    </header>
  );
}
