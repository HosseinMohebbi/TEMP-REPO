import StoragePositionsTableHeader from "@/Presentation/Panel/AdminStock/Product/StoragePositionsTableHeader";
import StoragePositionsTableItem, {
  type StoragePositionsTableItemProps,
} from "@/Presentation/Panel/AdminStock/Product/StoragePositionsTableItem";

export type StoragePositionsTableProps = {
  items: StoragePositionsTableItemProps[];
  emptyMessage?: string;
};

const StoragePositionsTable = ({
  items,
  emptyMessage = "موقعیت انبارشی برای این کالا ثبت نشده است.",
}: StoragePositionsTableProps) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="min-w-max w-full border-collapse text-xs text-foreground">
        <thead>
          <StoragePositionsTableHeader />
        </thead>
        <tbody>
          {items.length > 0 ? (
            items.map((item) => (
              <StoragePositionsTableItem key={item.id} {...item} />
            ))
          ) : (
            <tr>
              <td
                colSpan={3}
                className="px-4 py-8 text-center text-sm text-muted"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StoragePositionsTable;
