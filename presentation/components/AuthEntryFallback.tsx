import { ChevronLeft } from "lucide-react";

export function AuthEntryFallback() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-2 text-sm font-medium text-white/95 sm:px-3">
      ورود / عضویت
      <ChevronLeft className="size-4" aria-hidden strokeWidth={1.8} />
    </span>
  );
}
