import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import DeletButtonForTable from "@/Presentation/Panel/ui/DeletButtonForTable";
import EditButtonForTable from "@/Presentation/Panel/ui/EditButtonForTable";
import SwitchButton from "@/Presentation/Panel/ui/SwitchButton";

export type ProvidersContainerItemProps = {
  rowNumber: number;
  name: string;
  providerTypeLabel: string;
  isActive: boolean;
  isToggling: boolean;
  onToggleStatus: () => void;
  onEdit: () => void;
};

const ProvidersContainerItem = ({
  rowNumber,
  name,
  providerTypeLabel,
  isActive,
  isToggling,
  onToggleStatus,
  onEdit,
}: ProvidersContainerItemProps) => {
  return (
    <div className="panel-table-row w-full">
      <div className="panel-table-col w-16">{toPersianDigits(rowNumber)}</div>
      <div className="panel-table-col-flex font-medium">{toPersianDigits(name)}</div>
      <div className="panel-table-col-flex">{toPersianDigits(providerTypeLabel)}</div>
      <div className="panel-table-col w-40">
        <SwitchButton
          checked={isActive}
          disabled={isToggling}
          onChange={onToggleStatus}
          className="justify-center"
        />
      </div>
      <div className="panel-table-col-flex min-w-52">
        <div className="inline-flex items-center justify-center gap-2">
          <EditButtonForTable onClick={onEdit} />
          <DeletButtonForTable disabled />
        </div>
      </div>
    </div>
  );
};

export default ProvidersContainerItem;
