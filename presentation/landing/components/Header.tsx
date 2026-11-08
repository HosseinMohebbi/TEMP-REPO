import { ChevronLeft, Search } from "lucide-react";
import { navLinks } from "../data/static-content";
import { Logo } from "./ui/Logo";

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
          <a
            href="#panels"
            className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand-soft sm:inline-flex"
          >
            <Search className="size-4" aria-hidden strokeWidth={1.8} />
            گشت‌وگذار در پنل‌ها
          </a>
          <a
            href="#login"
            className="inline-flex items-center gap-1 rounded-full px-2 py-2 text-sm font-medium text-white/95 transition-colors hover:text-white sm:px-3"
          >
            ورود / عضویت
            <ChevronLeft className="size-4" aria-hidden strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </header>
  );
}
