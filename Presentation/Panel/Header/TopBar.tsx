"use client";

import { Menu } from "lucide-react";
import { usePanelSidebar } from "@/Presentation/Panel/PanelProviders";
import CurrentPath from "./CurrentPath";
import UserDetail from "./UserDetail";

type TopBarProps = {
  userName?: string;
  userRole?: string;
};

const TopBar = ({
  userName = "علی محمدی",
  userRole = "انباردار",
}: TopBarProps = {}) => {
  const { open } = usePanelSidebar();

  return (
    <div className="sticky top-0 z-30 flex w-full min-w-0 shrink-0 items-center justify-between gap-3 border-b border-border bg-white px-3 py-3 sm:gap-4 sm:px-5 lg:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          aria-label="باز کردن منو"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-surface lg:hidden"
          onClick={open}
        >
          <Menu className="size-5" aria-hidden strokeWidth={2} />
        </button>
        <CurrentPath />
      </div>
      <UserDetail name={userName} role={userRole} />
    </div>
  );
};

export default TopBar;
