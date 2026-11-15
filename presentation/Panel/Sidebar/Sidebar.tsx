import type { PanelSidebarRole } from "@/Domain/PanelSidebarList";
import Items from "./Items";
import Logo from "./Logo";
import LogoutButton from "./LogoutButton";
import UserDetail from "./UserDetail";

type SidebarProps = {
  role: PanelSidebarRole;
};

const Sidebar = ({ role }: SidebarProps) => {
  return (
    <aside className="sticky top-0 flex h-screen w-[22.5rem] shrink-0 flex-col items-center overflow-hidden bg-brand px-3 pt-5 text-white">
      <Logo />
      <UserDetail role={role} />
      <Items role={role} />
      <LogoutButton />
    </aside>
  );
};

export default Sidebar;
