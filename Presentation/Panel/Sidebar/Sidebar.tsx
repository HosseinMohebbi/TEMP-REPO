import type { PanelSidebarRole } from "@/Domain/PanelSidebarList";
import Items from "./Items";
import Logo from "./Logo";
import LogoutButton from "./LogoutButton";
import SidebarCloseButton from "./SidebarCloseButton";
import UserDetail from "./UserDetail";

type SidebarProps = {
  role: PanelSidebarRole;
  userRoles?: string[];
  onToggle: () => void;
};

const Sidebar = ({ role, userRoles, onToggle }: SidebarProps) => {
  return (
    <aside className="flex h-full min-h-0 w-full flex-col items-center overflow-hidden bg-brand px-3 pt-5 text-white">
      <Logo action={<SidebarCloseButton onToggle={onToggle} />} />
      <UserDetail role={role} />
      <Items role={role} userRoles={userRoles} />
      <LogoutButton />
    </aside>
  );
};

export default Sidebar;
