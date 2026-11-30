import type { ReactNode } from "react";
import CurrentPath from "./CurrentPath";
import UserDetail from "./UserDetail";

type TopBarProps = {
  userName?: string;
  userRole?: string;
  menuButton?: ReactNode;
};

const TopBar = ({
  userName = "علی محمدی",
  userRole = "انباردار",
  menuButton,
}: TopBarProps = {}) => {
  return (
    <div className="sticky top-0 z-30 flex w-full min-w-0 shrink-0 items-center justify-between gap-3 border-b border-border bg-white px-3 py-3 sm:gap-4 sm:px-5 lg:px-6">
      <div className="flex min-w-0 items-center gap-2">
        {menuButton}
        <CurrentPath />
      </div>
      <UserDetail name={userName} role={userRole} />
    </div>
  );
};

export default TopBar;
