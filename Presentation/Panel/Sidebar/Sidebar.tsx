"use client";

import { X } from "lucide-react";
import type { PanelSidebarRole } from "@/Domain/PanelSidebarList";
import { usePanelSidebar } from "@/Presentation/Panel/PanelProviders";
import Items from "./Items";
import Logo from "./Logo";
import LogoutButton from "./LogoutButton";
import UserDetail from "./UserDetail";

type SidebarProps = {
  role: PanelSidebarRole;
  userRoles?: string[];
};

const Sidebar = ({ role, userRoles }: SidebarProps) => {
  const { isOpen, close } = usePanelSidebar();

  return (
    <>
      <button
        type="button"
        aria-label="بستن منو"
        tabIndex={isOpen ? 0 : -1}
        className={`fixed inset-0 z-40 bg-brand-dark/50 backdrop-blur-[1px] transition-opacity duration-300 lg:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={close}
      />

      <aside
        className={`fixed inset-y-0 right-0 z-50 flex h-screen w-[min(22.5rem,88vw)] shrink-0 flex-col items-center overflow-hidden bg-brand px-3 pt-5 text-white transition-transform duration-300 ease-out lg:static lg:z-auto lg:w-[22.5rem] lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          aria-label="بستن منو"
          className="absolute top-4 left-3 inline-flex size-10 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/10 lg:hidden"
          onClick={close}
        >
          <X className="size-5" aria-hidden strokeWidth={2} />
        </button>

        <Logo />
        <UserDetail role={role} />
        <Items role={role} userRoles={userRoles} />
        <LogoutButton />
      </aside>
    </>
  );
};

export default Sidebar;
