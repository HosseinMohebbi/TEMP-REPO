import type { PanelSidebarRole } from "@/Domain/PanelSidebarList";
import type { PanelBasePath } from "@/Application/Auth/Utils/roleRoutes";
import Items from "./Items";
import Logo from "./Logo";
import LogoutButton from "./LogoutButton";
import UserDetail from "./UserDetail";

type SidebarProps = {
  role: PanelSidebarRole;
  basePath: PanelBasePath;
};

const Sidebar = ({ role, basePath }: SidebarProps) => {
  return (
    <aside className="flex h-screen w-[22.5rem] shrink-0 flex-col items-center overflow-hidden bg-brand px-3 pt-5 text-white">
      <Logo />
      <UserDetail role={role} />
      <Items role={role} basePath={basePath} />
      <LogoutButton />
    </aside>
  );
};

export default Sidebar;
