import TitleBox from "./TitleBox";
import TopBar from "./TopBar";

type HeaderProps = {
  title?: string;
  description?: string;
  userName?: string;
  userRole?: string;
};

const Header = ({
  title = "بارکد و لیبل",
  description = "پنل انباردار",
  userName = "علی محمدی",
  userRole = "انباردار",
}: HeaderProps = {}) => {
  return (
    <div className="flex w-full flex-col">
      <TopBar userName={userName} userRole={userRole} />
      <div className="px-3 pt-3 sm:px-4 sm:pt-4 lg:px-6 lg:pt-6">
        <TitleBox title={title} description={description} />
      </div>
    </div>
  );
};

export default Header;
