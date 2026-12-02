import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ChangeButtonForTable from "@/Presentation/Panel/ui/ChangeButtonForTable";
import DeletButtonForTable from "@/Presentation/Panel/ui/DeletButtonForTable";
import EditButtonForTable from "@/Presentation/Panel/ui/EditButtonForTable";
import SwitchButton from "@/Presentation/Panel/ui/SwitchButton";

export type UsersContainerItemProps = {
  firstName: string;
  lastName: string;
  nationalId: string;
  phoneNumber: string;
  userName: string;
  isActive: boolean;
  isToggling: boolean;
  onToggleStatus: () => void;
  onEdit: () => void;
  onChangePassword: () => void;
};

const UsersContainerItem = ({
  firstName,
  lastName,
  nationalId,
  phoneNumber,
  userName,
  isActive,
  isToggling,
  onToggleStatus,
  onEdit,
  onChangePassword,
}: UsersContainerItemProps) => {
  const fullName = `${firstName} ${lastName}`.trim();

  return (
    <>
      <article className="space-y-3 border-b border-border p-3 last:border-b-0 lg:hidden">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 text-start">
            <p className="truncate font-medium text-foreground">
              {toPersianDigits(fullName)}
            </p>
            <p className="truncate text-sm text-muted">
              {toPersianDigits(userName)}
            </p>
          </div>
          <SwitchButton
            checked={isActive}
            disabled={isToggling}
            onChange={onToggleStatus}
            className="shrink-0"
          />
        </div>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="min-w-0 text-start">
            <dt className="text-xs text-muted">کد ملی</dt>
            <dd className="mt-0.5 truncate text-foreground">
              {toPersianDigits(nationalId)}
            </dd>
          </div>
          <div className="min-w-0 text-start">
            <dt className="text-xs text-muted">شماره تماس</dt>
            <dd className="mt-0.5 truncate text-foreground">
              {toPersianDigits(phoneNumber)}
            </dd>
          </div>
        </dl>
        <div className="flex flex-wrap items-center gap-2">
          <ChangeButtonForTable onClick={onChangePassword} />
          <EditButtonForTable onClick={onEdit} />
          <DeletButtonForTable disabled />
        </div>
      </article>
      <div className="panel-table-row hidden w-full lg:flex">
        <div className="panel-table-col-flex font-medium">
          {toPersianDigits(firstName)}
        </div>
        <div className="panel-table-col-flex">{toPersianDigits(lastName)}</div>
        <div className="panel-table-col w-36">{toPersianDigits(nationalId)}</div>
        <div className="panel-table-col w-36">{toPersianDigits(phoneNumber)}</div>
        <div className="panel-table-col-flex">{toPersianDigits(userName)}</div>
        <div className="panel-table-col w-36">
          <SwitchButton
            checked={isActive}
            disabled={isToggling}
            onChange={onToggleStatus}
            className="justify-center"
          />
        </div>
        <div className="panel-table-col-flex min-w-64">
          <div className="inline-flex items-center justify-center gap-2">
            <ChangeButtonForTable onClick={onChangePassword} />
            <EditButtonForTable onClick={onEdit} />
            <DeletButtonForTable disabled />
          </div>
        </div>
      </div>
    </>
  );
};

export default UsersContainerItem;
