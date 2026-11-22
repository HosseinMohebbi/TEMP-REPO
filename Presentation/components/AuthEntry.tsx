import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getJwtPayloadAction } from "@/app/Actions/GetJwtPayloadAction";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { RoleRoutesService } from "@/Application/Auth/Services/RoleRoutesService";
import { LoginEntryButton } from "@/Presentation/components/LoginEntryButton";

const entryClassName =
  "inline-flex items-center gap-0.5 rounded-full px-1.5 py-2 text-xs font-medium text-white/95 transition-colors hover:text-white sm:gap-1 sm:px-3 sm:text-sm cursor-pointer";

export async function AuthEntry() {
  const payload = await getJwtPayloadAction();

  if (payload) {
    const { Roles: roles } = new JwtService().GetRolesFromPayload({
      Payload: payload,
    });
    const { PanelPath } = new RoleRoutesService().GetPanelPathForRoles({
      Roles: roles,
    });
    const panelPath = PanelPath ?? "/";

    return (
      <Link href={panelPath} className={entryClassName}>
        پنل کاربری
        <ChevronLeft className="size-3.5 sm:size-4" aria-hidden strokeWidth={1.8} />
      </Link>
    );
  }

  return <LoginEntryButton />;
}
