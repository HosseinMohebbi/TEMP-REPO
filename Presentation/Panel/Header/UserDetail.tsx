import { UserIcon } from "@/Presentation/Svgs/UserIcon";

type UserDetailProps = {
  name: string;
  role: string;
};

const UserDetail = ({ name, role }: UserDetailProps) => {
  return (
    <div className="inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-border bg-white px-2.5 py-2">
      <div className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <UserIcon className="size-5" />
      </div>
      <div className="min-w-0 pe-1 text-start">
        <p className="truncate text-sm font-semibold text-foreground">{name}</p>
        {/* <p className="truncate text-xs text-muted">{role}</p> */}
      </div>
    </div>
  );
};

export default UserDetail;
