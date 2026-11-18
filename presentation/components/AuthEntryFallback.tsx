import { ChevronLeft } from "lucide-react";

export function AuthEntryFallback() {
  return (
    <span className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-2 text-xs font-medium text-white/95 sm:gap-1 sm:px-3 sm:text-sm">
      ورود / عضویت
      <ChevronLeft className="size-3.5 sm:size-4" aria-hidden strokeWidth={1.8} />
    </span>
  );
}
