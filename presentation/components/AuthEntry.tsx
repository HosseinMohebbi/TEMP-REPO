import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getJwtPayload } from "@/app/Actions/GetJwtPayload";
import { LoginEntryButton } from "@/presentation/components/LoginEntryButton";

const entryClassName =
  "inline-flex items-center gap-1 rounded-full px-2 py-2 text-sm font-medium text-white/95 transition-colors hover:text-white sm:px-3 cursor-pointer";

export async function AuthEntry() {
  const payload = await getJwtPayload();

  if (payload) {
    return (
      <Link href="/panel" className={entryClassName}>
        پنل کاربری
        <ChevronLeft className="size-4" aria-hidden strokeWidth={1.8} />
      </Link>
    );
  }

  return <LoginEntryButton />;
}
