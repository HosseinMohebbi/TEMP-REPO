import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getJwtPayloadAction } from "@/app/Actions/GetJwtPayloadAction";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { RoleRoutesService } from "@/Application/Auth/Services/RoleRoutesService";
import { LoginEntryButton } from "@/presentation/components/LoginEntryButton";

const entryClassName =
  "inline-flex items-center gap-1 rounded-full px-2 py-2 text-sm font-medium text-white/95 transition-colors hover:text-white sm:px-3 cursor-pointer";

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
        <ChevronLeft className="size-4" aria-hidden strokeWidth={1.8} />
      </Link>
    );
  }

  return <LoginEntryButton />;
}
