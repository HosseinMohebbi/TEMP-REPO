"use client";

import { createContext, useContext, type ReactNode } from "react";
import { usePathname } from "next/navigation";

const SidebarPathContext = createContext("");

export function useSidebarPath() {
  return useContext(SidebarPathContext);
}

type SidebarWrapperProps = {
  children: ReactNode;
};

export default function SidebarWrapper({ children }: SidebarWrapperProps) {
  const pathname = usePathname();

  return (
    <SidebarPathContext.Provider value={pathname}>
      {children}
    </SidebarPathContext.Provider>
  );
}
