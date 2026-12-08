import ReceiptHistoryTableHeader from "@/Presentation/Panel/AdminStock/Product/ReceiptHistoryTableHeader";
import ReceiptHistoryTableItem, {
  type ReceiptHistoryTableItemProps,
} from "@/Presentation/Panel/AdminStock/Product/ReceiptHistoryTableItem";

export type ReceiptHistoryTableProps = {
  items: ReceiptHistoryTableItemProps[];
  emptyMessage?: string;
};

const ReceiptHistoryTable = ({
  items,
  emptyMessage = "تاریخچه رسیدی برای این کالا ثبت نشده است.",
}: ReceiptHistoryTableProps) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <div className="min-w-max">
        <ReceiptHistoryTableHeader />

        {items.length > 0 ? (
          items.map((item, index) => (
            <ReceiptHistoryTableItem
              key={`${item.id}-${item.receiptCode}-${item.productColor}-${item.productSizes}-${index}`}
              {...item}
            />
          ))
        ) : (
          <p className="px-4 py-8 text-center text-sm text-muted">
            {emptyMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default ReceiptHistoryTable;
