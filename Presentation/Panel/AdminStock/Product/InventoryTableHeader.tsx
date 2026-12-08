import { ChevronDown } from "lucide-react";

type InventoryTableHeaderProps = {
  isOpen?: boolean;
};

const InventoryTableHeader = ({ isOpen = false }: InventoryTableHeaderProps) => {
  return (
    <div className="panel-table-header w-full">
      <div className="panel-table-col-flex-sm min-w-0 !text-start">رنگ</div>
      <div className="panel-table-col w-14">سایز</div>
      <div className="panel-table-col w-16">تعداد</div>
      <div className="panel-table-col flex w-8 items-center justify-center px-1">
        <ChevronDown
          className={`size-4 shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          strokeWidth={1.8}
          aria-hidden
        />
      </div>
    </div>
  );
};

export default InventoryTableHeader;
