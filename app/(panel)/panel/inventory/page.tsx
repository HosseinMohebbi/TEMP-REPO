import { redirect } from "next/navigation";
import { getJwtPayload } from "@/app/Actions/GetJwtPayload";
import { getRolesFromPayload } from "@/Application/Auth/Utils/jwt";
import {
  canAccessAdminPanel,
  getSidebarRoleForRoles,
} from "@/Application/Auth/Utils/roleRoutes";
import { PlaceholderPage } from "@/Presentation/Panel/PlaceholderPage";
import { StocksManagementPage } from "@/Presentation/Panel/Stocks/StocksManagementPage";

export default async function PanelInventoryPage() {
  const roles = getRolesFromPayload(await getJwtPayload());
  const sidebarRole = getSidebarRoleForRoles(roles);

  if (!sidebarRole) {
    redirect("/");
  }

  if (canAccessAdminPanel(roles)) {
    return <StocksManagementPage />;
  }

  return <PlaceholderPage title="موجودی و قفسه‌بندی" />;
}
