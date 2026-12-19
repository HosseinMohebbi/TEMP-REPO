"use client";

import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import type { PanelSidebarRole } from "@/Domain/PanelSidebarList";
import TopBar from "@/Presentation/Panel/Header/TopBar";
import Sidebar from "@/Presentation/Panel/Sidebar";

type PanelShellProps = {
  role: PanelSidebarRole;
  userRoles?: string[];
  userName?: string;
  children: ReactNode;
};

export default function PanelShell({
  role,
  userRoles,
  userName,
  children,
}: PanelShellProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen((open) => !open);

  return (
    <div
      dir="rtl"
      className="relative grid h-screen w-full max-w-full grid-cols-1 overflow-hidden sm:grid-cols-[19.125rem_minmax(0,1fr)]"
    >
      <div
        className={`z-40 min-h-0 min-w-0 max-sm:absolute max-sm:inset-y-0 max-sm:start-0 max-sm:w-[min(19.125rem,88vw)] max-sm:transition-transform max-sm:duration-200 max-sm:ease-out sm:static ${
          isOpen ? "max-sm:translate-x-0" : "max-sm:translate-x-full"
        }`}
      >
        <Sidebar role={role} userRoles={userRoles} onToggle={toggleSidebar} />
      </div>

      <div className="flex min-h-0 min-w-0 flex-col overflow-hidden">
        <TopBar
          userName={userName}
          menuButton={
            <button
              type="button"
              aria-expanded={isOpen}
              aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-surface sm:hidden"
              onClick={toggleSidebar}
            >
              {isOpen ? (
                <X className="size-5" aria-hidden strokeWidth={2} />
              ) : (
                <Menu className="size-5" aria-hidden strokeWidth={2} />
              )}
            </button>
          }
        />
        <div className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto bg-surface">
          {children}
        </div>
      </div>
    </div>
  );
}
