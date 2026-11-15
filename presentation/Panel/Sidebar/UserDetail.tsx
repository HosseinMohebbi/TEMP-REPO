import { ShieldIcon } from "@/presentation/Svgs/ShieldIcon";
import type { PanelSidebarRole } from "@/Domain/PanelSidebarList";

type UserDetailProps = {
  role: PanelSidebarRole;
};

const ROLE_LABELS: Record<PanelSidebarRole, { title: string; subtitle: string }> =
  {
    admin: {
      title: "پنل مدیریت",
      subtitle: "مدیر سامانه",
    },
    warehouse: {
      title: "پنل انباردار",
      subtitle: "انباردار سامانه",
    },
    group: {
      title: "پنل گروه",
      subtitle: "گروه مردمی",
    },
    donor: {
      title: "پنل خیر",
      subtitle: "خیر و تأمین‌کننده",
    },
    sponsor: {
      title: "پنل نهاد حامی",
      subtitle: "نهاد حامی",
    },
  };

const UserDetail = ({ role }: UserDetailProps) => {
  const labels = ROLE_LABELS[role];

  return (
    <div className="my-3 flex h-20 w-[95%] items-center justify-center gap-2 rounded-xl bg-[#eff4ea]">
      <div className="mr-5 flex w-full items-center justify-start gap-2">
        <div className="flex size-11 items-center justify-center rounded-[12px] bg-[#285356]">
          <ShieldIcon className="h-8 w-8 text-white" />
        </div>
        <div>
          <p className="text-[#2d5f5f]">{labels.title}</p>
          <p className="text-sm text-[#2d5f5f]">{labels.subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
