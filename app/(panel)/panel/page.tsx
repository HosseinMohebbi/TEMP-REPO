import { getJwtPayloadAction } from "@/app/Actions/GetJwtPayloadAction";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { RoleRoutesService } from "@/Application/Auth/Services/RoleRoutesService";
import { PlaceholderPage } from "@/presentation/Panel/PlaceholderPage";

const DASHBOARD_TITLES: Record<string, string> = {
  admin: "داشبورد مدیریت",
  warehouse: "داشبورد انباردار",
  group: "داشبورد گروه مردمی",
  donor: "داشبورد خیر",
  sponsor: "داشبورد نهاد حامی",
};

export default async function PanelHomePage() {
  const { Roles: roles } = new JwtService().GetRolesFromPayload({
    Payload: await getJwtPayloadAction(),
  });
  const { SidebarRole: sidebarRole } =
    new RoleRoutesService().GetSidebarRoleForRoles({ Roles: roles });
  const title =
    (sidebarRole && DASHBOARD_TITLES[sidebarRole]) || "داشبورد";

  return <PlaceholderPage title={title} />;
}
