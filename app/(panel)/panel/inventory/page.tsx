import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getJwtPayloadAction } from "@/app/Actions/GetJwtPayloadAction";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { RoleRoutesService } from "@/Application/Auth/Services/RoleRoutesService";
import { PlaceholderPage } from "@/Presentation/Panel/PlaceholderPage";
import { StocksManagementPage } from "@/Presentation/Panel/Stocks/StocksManagementPage";

export default function PanelInventoryPage() {
  return (
    <Suspense fallback={<PlaceholderPage title="موجودی و قفسه‌بندی" />}>
      <PanelInventoryContent />
    </Suspense>
  );
}

async function PanelInventoryContent() {
  const { Roles: roles } = new JwtService().GetRolesFromPayload({
    Payload: await getJwtPayloadAction(),
  });
  const roleRoutesService = new RoleRoutesService();
  const { SidebarRole: sidebarRole } =
    roleRoutesService.GetSidebarRoleForRoles({ Roles: roles });

  if (!sidebarRole) {
    redirect("/");
  }

  if (roleRoutesService.CanAccessAdminPanel({ Roles: roles }).CanAccess) {
    return <StocksManagementPage />;
  }

  return <PlaceholderPage title="موجودی و قفسه‌بندی" />;
}
