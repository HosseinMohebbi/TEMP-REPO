import { Wallet } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import DeletButtonForTable from "@/Presentation/Panel/ui/DeletButtonForTable";
import EditButtonForTable from "@/Presentation/Panel/ui/EditButtonForTable";
import SwitchButton from "@/Presentation/Panel/ui/SwitchButton";

export type GroupsContainerItemProps = {
  name: string;
  code: string;
  managerName: string;
  managerPhoneNumber: string;
  managerNationalId: string;
  providerNames: string[];
  isActive: boolean;
  isToggling: boolean;
  onToggleStatus: () => void;
  onEdit: () => void;
  onViewCredits: () => void;
};

const GroupsContainerItem = ({
  name,
  code,
  managerName,
  managerPhoneNumber,
  managerNationalId,
  providerNames,
  isActive,
  isToggling,
  onToggleStatus,
  onEdit,
  onViewCredits,
}: GroupsContainerItemProps) => {
  return (
    <div className="panel-table-row w-full">
      <div className="panel-table-col-flex-sm font-medium">
        {toPersianDigits(name || "—")}
      </div>
      <div className="panel-table-col w-32">
        {toPersianDigits(code || "—")}
      </div>
      <div className="panel-table-col-flex-sm">{toPersianDigits(managerName || "—")}</div>
      <div className="panel-table-col w-36">
        {toPersianDigits(managerPhoneNumber || "—")}
      </div>
      <div className="panel-table-col w-36">
        {toPersianDigits(managerNationalId || "—")}
      </div>
      <div className="panel-table-col-flex-sm min-w-44">
        <span className="line-clamp-2 whitespace-normal leading-6">
          {toPersianDigits(
            providerNames.length > 0 ? providerNames.join("، ") : "—",
          )}
        </span>
      </div>
      <div className="panel-table-col w-36">
        <SwitchButton
          checked={isActive}
          disabled={isToggling}
          onChange={onToggleStatus}
          className="justify-center"
        />
      </div>
      <div className="panel-table-col-flex-sm min-w-80">
        <div className="inline-flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={onViewCredits}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand/15"
          >
            <Wallet className="size-3.5" aria-hidden strokeWidth={1.8} />
            مشاهده و تخصیص اعتبار
          </button>
          <EditButtonForTable onClick={onEdit} />
          <DeletButtonForTable disabled />
        </div>
      </div>
    </div>
  );
};

export default GroupsContainerItem;
