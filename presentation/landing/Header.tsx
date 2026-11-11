import { Suspense } from "react";
import { navLinks } from "@/Domain/MenuList/HeaderNavLinks";
import { AuthEntry } from "@/presentation/components/AuthEntry";
import { AuthEntryFallback } from "@/presentation/components/AuthEntryFallback";
import { Logo } from "@/presentation/landing/Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-brand text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Logo variant="light" />

        <nav className="hidden items-center gap-6 text-sm lg:flex" aria-label="منوی اصلی">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/90 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Suspense fallback={<AuthEntryFallback />}>
            <AuthEntry />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
