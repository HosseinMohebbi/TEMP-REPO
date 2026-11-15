import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getJwtPayload } from "@/app/Actions/GetJwtPayload";
import { getRolesFromPayload } from "@/Application/Auth/Utils/jwt";
import {
  getPanelPathForRoles,
  getSidebarRoleForRoles,
  PANEL_BASE_PATH,
} from "@/Application/Auth/Utils/roleRoutes";
import Sidebar from "@/Presentation/Panel/Sidebar";
import SidebarWrapper from "@/Presentation/Panel/Sidebar/SidebarWrapper";

export default async function PanelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const payload = await getJwtPayload();
  const roles = getRolesFromPayload(payload);
  const sidebarRole = getSidebarRoleForRoles(roles);
  const panelPath = getPanelPathForRoles(roles);

  if (!sidebarRole || !panelPath) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen">
      <Suspense
        fallback={<Sidebar role={sidebarRole} basePath={PANEL_BASE_PATH} />}
      >
        <SidebarWrapper>
          <Sidebar role={sidebarRole} basePath={PANEL_BASE_PATH} />
        </SidebarWrapper>
      </Suspense>
      <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden bg-surface p-3 sm:p-4 lg:p-6">
        {children}
      </main>
    </div>
  );
}
