import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getJwtPayloadAction } from "@/app/Actions/GetJwtPayloadAction";
import { getRolesFromPayload } from "@/Application/Auth/Utils/jwt";
import { getPanelPathForRoles } from "@/Application/Auth/Utils/roleRoutes";
import { LoginEntryButton } from "@/presentation/components/LoginEntryButton";

const entryClassName =
  "inline-flex items-center gap-1 rounded-full px-2 py-2 text-sm font-medium text-white/95 transition-colors hover:text-white sm:px-3 cursor-pointer";

export async function AuthEntry() {
  const payload = await getJwtPayloadAction();

  if (payload) {
    const panelPath = getPanelPathForRoles(getRolesFromPayload(payload)) ?? "/";

    return (
      <Link href={panelPath} className={entryClassName}>
        پنل کاربری
        <ChevronLeft className="size-4" aria-hidden strokeWidth={1.8} />
      </Link>
    );
  }

  return <LoginEntryButton />;
}
