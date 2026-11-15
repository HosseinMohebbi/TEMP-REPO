import { getJwtPayloadAction } from "@/app/Actions/GetJwtPayloadAction";
import { getRolesFromPayload } from "@/Application/Auth/Utils/jwt";
import { getSidebarRoleForRoles } from "@/Application/Auth/Utils/roleRoutes";
import { PlaceholderPage } from "@/presentation/Panel/PlaceholderPage";

const DASHBOARD_TITLES: Record<string, string> = {
  admin: "داشبورد مدیریت",
  warehouse: "داشبورد انباردار",
  group: "داشبورد گروه مردمی",
  donor: "داشبورد خیر",
  sponsor: "داشبورد نهاد حامی",
};

export default async function PanelHomePage() {
  const roles = getRolesFromPayload(await getJwtPayloadAction());
  const sidebarRole = getSidebarRoleForRoles(roles);
  const title =
    (sidebarRole && DASHBOARD_TITLES[sidebarRole]) || "داشبورد";

  return <PlaceholderPage title={title} />;
}
