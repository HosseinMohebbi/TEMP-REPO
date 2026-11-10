import { ShieldIcon } from "@/presentation/Svgs/ShieldIcon";

const UserDetail = () => {
  return (
    <div className="flex gap-2 my-3 bg-[#eff4ea] w-[95%] h-20 rounded-xl items-center justify-center">
        <div className="flex gap-2 items-center justify-start mr-5 w-full">

      <div className="flex size-11 items-center justify-center rounded-[12px] bg-[#285356]">
        <ShieldIcon className="w-8 h-8 text-white" />
      </div>
      <div>
        <p className="text-[#2d5f5f]">مدیریت کاربران</p>
        <p className="text-[#2d5f5f] text-sm">مدیر سامانه</p>
      </div>
        </div>
    </div>
  );
};

export default UserDetail;
