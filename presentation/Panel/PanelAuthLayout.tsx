import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getJwtPayloadAction } from "@/app/Actions/GetJwtPayloadAction";
import { getRolesFromPayload } from "@/Application/Auth/Utils/jwt";
import {
  getPanelPathForRoles,
  getSidebarRoleForRoles,
} from "@/Application/Auth/Utils/roleRoutes";
import TitleBox from "@/presentation/Panel/Header/TitleBox";
import TopBar from "@/presentation/Panel/Header/TopBar";
import Sidebar from "@/presentation/Panel/Sidebar";

type PanelAuthLayoutProps = {
  children: React.ReactNode;
};

const PanelAuthLayout = async ({ children }: PanelAuthLayoutProps) => {
  const payload = await getJwtPayloadAction();
  const roles = getRolesFromPayload(payload);
  const sidebarRole = getSidebarRoleForRoles(roles);
  const panelPath = getPanelPathForRoles(roles);

  if (!sidebarRole || !panelPath) {
    redirect("/");
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Suspense fallback={<Sidebar role={sidebarRole} />}>
        <Sidebar role={sidebarRole} />
      </Suspense>
      <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-surface">
        <TopBar />
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
          <div className="flex flex-col gap-3 p-3 sm:gap-4 sm:p-4 lg:gap-6 lg:p-6">
            <TitleBox title="بارکد و لیبل" description="پنل انباردار" />
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PanelAuthLayout;
