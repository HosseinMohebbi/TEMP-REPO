import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { getJwtPayloadAction } from "@/app/Actions/GetJwtPayloadAction";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { RoleRoutesService } from "@/Application/Auth/Services/RoleRoutesService";
import PanelProviders from "@/Presentation/Panel/PanelProviders";
import PanelTitleBox from "@/Presentation/Panel/Header/PanelTitleBox";
import TopBar from "@/Presentation/Panel/Header/TopBar";
import Sidebar from "@/Presentation/Panel/Sidebar";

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

  return (
    <PanelProviders>
      <div className="flex h-screen w-full max-w-full overflow-hidden">
        <Suspense fallback={<Sidebar role={sidebarRole} userRoles={roles} />}>
          <Sidebar role={sidebarRole} userRoles={roles} />
        </Suspense>
        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-surface">
          <TopBar />
          <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden">
            <div className="flex w-full max-w-full min-w-0 flex-col gap-3 p-3 sm:gap-4 sm:p-4 lg:gap-6 lg:p-6">
              <PanelTitleBox />
              {children}
            </div>
          </div>
        </main>
      </div>
    </PanelProviders>
  );
};

export default PanelAuthLayout;
