import CurrentPath from "./CurrentPath";
import UserDetail from "./UserDetail";

type TopBarProps = {
  userName?: string;
  userRole?: string;
};

const TopBar = ({
  userName = "علی محمدی",
  userRole = "انباردار",
}: TopBarProps = {}) => {
  return (
    <div className="sticky top-0 z-30 flex w-full shrink-0 items-center justify-between gap-4 border-b border-border bg-white px-4 py-3 sm:px-5 lg:px-6">
      <CurrentPath />
      <UserDetail name={userName} role={userRole} />
    </div>
  );
};

export default TopBar;
