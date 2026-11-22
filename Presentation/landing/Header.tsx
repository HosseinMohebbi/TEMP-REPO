import { Suspense } from "react";
import { navLinks } from "@/Domain/MenuList/HeaderNavLinks";
import { AuthEntry } from "@/Presentation/components/AuthEntry";
import { AuthEntryFallback } from "@/Presentation/components/AuthEntryFallback";
import { Logo } from "@/Presentation/landing/Logo";
import { MobileNav } from "@/Presentation/landing/MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-brand text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          <MobileNav />
          <Logo variant="light" iconOnlyOnMobile />
        </div>

        <nav
          className="hidden items-center gap-4 text-sm lg:flex xl:gap-6"
          aria-label="منوی اصلی"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-white/90 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center">
          <Suspense fallback={<AuthEntryFallback />}>
            <AuthEntry />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
