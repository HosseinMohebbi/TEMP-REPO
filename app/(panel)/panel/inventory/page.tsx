import { redirect } from "next/navigation";
import { getJwtPayloadAction } from "@/app/Actions/GetJwtPayloadAction";
import { getRolesFromPayload } from "@/Application/Auth/Utils/jwt";
import {
  canAccessAdminPanel,
  getSidebarRoleForRoles,
} from "@/Application/Auth/Utils/roleRoutes";
import { PlaceholderPage } from "@/presentation/Panel/PlaceholderPage";
import { StocksManagementPage } from "@/presentation/Panel/Stocks/StocksManagementPage";

export default async function PanelInventoryPage() {
  const roles = getRolesFromPayload(await getJwtPayloadAction());
  const sidebarRole = getSidebarRoleForRoles(roles);

  if (!sidebarRole) {
    redirect("/");
  }

  if (canAccessAdminPanel(roles)) {
    return <StocksManagementPage />;
  }

  return <PlaceholderPage title="موجودی و قفسه‌بندی" />;
}
