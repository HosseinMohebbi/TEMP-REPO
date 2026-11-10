import Items from "./Items";
import Logo from "./Logo";
import UserDetail from "./UserDetail";

const Sidebar = () => {
  return (
    <aside className="flex h-screen w-[22.5rem] shrink-0 flex-col items-center overflow-hidden bg-brand px-3 pt-5 text-white">
      <Logo />
      <UserDetail />
      <Items />
    </aside>
  );
};

export default Sidebar;
