import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getJwtPayloadAction } from "@/app/Actions/GetJwtPayloadAction";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { RoleRoutesService } from "@/Application/Auth/Services/RoleRoutesService";
import PanelProviders from "@/Presentation/Panel/PanelProviders";
import PanelShell from "@/Presentation/Panel/PanelShell";
import PanelTitleBox from "@/Presentation/Panel/Header/PanelTitleBox";

type PanelAuthLayoutProps = {
  children: ReactNode;
};

const PanelAuthLayout = async ({ children }: PanelAuthLayoutProps) => {
  const payload = await getJwtPayloadAction();
  if (!payload) {
    redirect("/");
  }

  const { Roles: roles } = new JwtService().GetRolesFromPayload({
    Payload: payload,
  });
  const roleRoutesService = new RoleRoutesService();
  const { SidebarRole: sidebarRole } = roleRoutesService.GetSidebarRoleForRoles(
    { Roles: roles },
  );
  const { PanelPath: panelPath } = roleRoutesService.GetPanelPathForRoles({
    Roles: roles,
  });

  if (!sidebarRole || !panelPath) {
    redirect("/");
  }

  const firstName =
    typeof payload.firstName === "string" ? payload.firstName.trim() : "";
  const lastName =
    typeof payload.lastName === "string" ? payload.lastName.trim() : "";
  const userName = `${firstName} ${lastName}`.trim();

  return (
    <PanelProviders>
      <PanelShell role={sidebarRole} userRoles={roles} userName={userName}>
        <div className="flex w-full max-w-full min-w-0 flex-col gap-3 p-3 sm:gap-4 sm:p-4 lg:gap-6 lg:p-6">
          <PanelTitleBox />
          {children}
        </div>
      </PanelShell>
    </PanelProviders>
  );
};

export default PanelAuthLayout;
