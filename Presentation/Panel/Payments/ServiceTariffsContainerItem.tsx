import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import DeletButtonForTable from "@/Presentation/Panel/ui/DeletButtonForTable";
import EditButtonForTable from "@/Presentation/Panel/ui/EditButtonForTable";
import SwitchButton from "@/Presentation/Panel/ui/SwitchButton";

export type ServiceTariffsContainerItemProps = {
  rowNumber: number;
  name: string;
  currentCost: number | null;
  isActive: boolean;
  isToggling: boolean;
  onViewHistory: () => void;
  onEdit: () => void;
  onToggleStatus: () => void;
  onDelete: () => void;
};

const ServiceTariffsContainerItem = ({
  rowNumber,
  name,
  currentCost,
  isActive,
  isToggling,
  onViewHistory,
  onEdit,
  onToggleStatus,
  onDelete,
}: ServiceTariffsContainerItemProps) => {
  return (
    <div className="panel-table-row w-full">
      <div className="panel-table-col w-16">{toPersianDigits(rowNumber)}</div>
      <div className="panel-table-col-flex font-medium">
        {toPersianDigits(name || "—")}
      </div>
      <div className="panel-table-col-flex min-w-48">
        {currentCost != null
          ? `${toPersianDigits(currentCost)} تومان`
          : "—"}
      </div>
      <div className="panel-table-col w-40">
        <button
          type="button"
          onClick={onViewHistory}
          className="inline-flex cursor-pointer items-center rounded-lg border border-foreground/20 bg-white px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface"
        >
          مشاهده سوابق
        </button>
      </div>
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
          <EditButtonForTable
            onClick={onEdit}
            ariaLabel={`ثبت هزینه جدید برای ${name}`}
          />
          <DeletButtonForTable
            onClick={onDelete}
            ariaLabel={`حذف ${name}`}
          />
        </div>
      </div>
    </div>
  );
};

export default ServiceTariffsContainerItem;
