"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AdminHeader } from "./AdminHeader";
import { AdminSidebar } from "./AdminSidebar";

type AdminLayoutShellProps = {
  children: React.ReactNode;
};

function resetHorizontalScroll() {
  window.scrollTo({ left: 0, top: window.scrollY });
  document.documentElement.scrollLeft = 0;
  document.body.scrollLeft = 0;
}

export function AdminLayoutShell({ children }: AdminLayoutShellProps) {
  const pathname = usePathname();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const closeMobileNav = useCallback(() => {
    setIsMobileNavOpen(false);
    resetHorizontalScroll();
  }, []);

  useEffect(() => {
    closeMobileNav();
  }, [pathname, closeMobileNav]);

  useEffect(() => {
    const html = document.documentElement;
    const previousHtmlOverflowX = html.style.overflowX;
    const previousBodyOverflowX = document.body.style.overflowX;

    html.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";

    return () => {
      html.style.overflowX = previousHtmlOverflowX;
      document.body.style.overflowX = previousBodyOverflowX;
    };
  }, []);

  useEffect(() => {
    if (!isMobileNavOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileNav();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      resetHorizontalScroll();
    };
  }, [isMobileNavOpen, closeMobileNav]);

  return (
    <div className="flex min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-surface">
      <AdminSidebar isOpen={isMobileNavOpen} onClose={closeMobileNav} />
      <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        <AdminHeader onMenuClick={() => setIsMobileNavOpen(true)} />
        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
