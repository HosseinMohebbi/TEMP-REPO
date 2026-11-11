"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ShieldCheck, UserRound, X } from "lucide-react";
import { Logo } from "@/Presentation/landing/Logo";
import { adminNavItems } from "@/Domain/Contents/AdminPanelSideBar";

type AdminSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

function isActivePath(pathname: string, href: string) {
  if (href === "/admin") {
    return pathname === "/admin";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <>
      <div className="px-4 pt-4">
        <div className="flex items-center gap-3 rounded-2xl bg-white/95 px-3 py-3 text-brand shadow-sm">
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-soft">
            <UserRound className="size-5" aria-hidden strokeWidth={1.8} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">مدیر اجرایی انبار</p>
          </div>
          <ShieldCheck
            className="size-4 shrink-0 text-brand-muted"
            aria-hidden
            strokeWidth={1.8}
          />
        </div>
      </div>

      <nav
        className="mt-4 flex-1 space-y-1 overflow-y-auto px-3 pb-6"
        aria-label="منوی پنل مدیریت"
      >
        {adminNavItems.map((item) => {
          const Icon = item.icon;

          if (item.children?.length) {
            const childActive = item.children.some((child) =>
              isActivePath(pathname, child.href),
            );

            return (
              <details
                key={item.label}
                className="group"
                open={childActive || undefined}
              >
                <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/90 transition-colors hover:bg-white/10 [&::-webkit-details-marker]:hidden">
                  <Icon
                    className="size-4 shrink-0"
                    aria-hidden
                    strokeWidth={1.8}
                  />
                  <span className="flex-1 text-start font-medium">
                    {item.label}
                  </span>
                  <ChevronDown
                    className="size-4 shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden
                    strokeWidth={1.8}
                  />
                </summary>

                <div className="mt-1 space-y-1 border-r border-white/15 pr-3 mr-5">
                  {item.children.map((child) => {
                    const active = isActivePath(pathname, child.href);

                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onNavigate}
                        className={`block rounded-lg px-3 py-2 text-xs leading-6 transition-colors ${
                          active
                            ? "bg-brand-soft font-bold text-brand"
                            : "text-white/80 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              </details>
            );
          }

          const href = item.href ?? "/admin";
          const active = isActivePath(pathname, href);

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-brand-soft font-bold text-brand"
                  : "text-white/90 hover:bg-white/10"
              }`}
            >
              <Icon className="size-4 shrink-0" aria-hidden strokeWidth={1.8} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  return (
    <>
      <aside className="hidden h-screen w-[17.5rem] shrink-0 flex-col bg-brand text-white lg:flex">
        <div className="border-b border-white/10 px-5 py-5">
          <Logo variant="light" />
        </div>
        <SidebarNav />
      </aside>

      {isOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="بستن منو"
            onClick={onClose}
            className="absolute inset-0 bg-brand-dark/50"
          />

          <aside className="absolute inset-y-0 right-0 flex h-full w-[min(17.5rem,88vw)] max-w-[88vw] flex-col bg-brand text-white shadow-xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-4">
              <Logo variant="light" />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="بستن منو"
              >
                <X className="size-5" aria-hidden strokeWidth={1.8} />
              </button>
            </div>
            <SidebarNav onNavigate={onClose} />
          </aside>
        </div>
      ) : null}
    </>
  );
}
