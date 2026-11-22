"use client";

import { useTransition } from "react";
import { LogOut } from "lucide-react";
import { logoutAction } from "@/app/Actions/LogoutAction";

export default function LogoutButton() {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="w-full border-t border-white/20 px-1 py-3">
      <button
        type="button"
        disabled={isPending}
        onClick={() => {
          startTransition(() => {
            void logoutAction();
          });
        }}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <LogOut className="size-4 shrink-0" aria-hidden strokeWidth={1.8} />
        <span>{isPending ? "در حال خروج..." : "خروج از حساب"}</span>
      </button>
    </div>
  );
}
