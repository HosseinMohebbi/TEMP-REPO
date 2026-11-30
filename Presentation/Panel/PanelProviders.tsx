"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { CartProvider } from "@/Presentation/Panel/CartProvider";

type PanelSidebarContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

const PanelSidebarContext = createContext<PanelSidebarContextValue | null>(
  null,
);

export function usePanelSidebar() {
  const context = useContext(PanelSidebarContext);
  if (!context) {
    throw new Error("usePanelSidebar must be used within PanelProviders");
  }
  return context;
}

type PanelProvidersProps = {
  children: ReactNode;
};

export default function PanelProviders({ children }: PanelProvidersProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((current) => !current), []);

  const sidebarValue = useMemo(
    () => ({ isOpen, open, close, toggle }),
    [isOpen, open, close, toggle],
  );

  return (
    <CartProvider>
      <PanelSidebarContext.Provider value={sidebarValue}>
        {children}
      </PanelSidebarContext.Provider>
    </CartProvider>
  );
}
