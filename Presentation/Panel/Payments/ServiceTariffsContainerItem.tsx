import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import EditButtonForTable from "@/Presentation/Panel/ui/EditButtonForTable";

export type ServiceTariffsContainerItemProps = {
  rowNumber: number;
  name: string;
  currentCost: number | null;
  onViewHistory: () => void;
  onEdit: () => void;
};

const ServiceTariffsContainerItem = ({
  rowNumber,
  name,
  currentCost,
  onViewHistory,
  onEdit,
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
      <div className="panel-table-col-flex min-w-40">
        <div className="inline-flex items-center justify-center gap-2">
          <EditButtonForTable
            onClick={onEdit}
            ariaLabel={`ثبت هزینه جدید برای ${name}`}
          />
        </div>
      </div>
    </div>
  );
};

export default ServiceTariffsContainerItem;
