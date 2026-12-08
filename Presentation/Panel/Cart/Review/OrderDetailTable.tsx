import OrderDetailTableHeader from "@/Presentation/Panel/Cart/Review/OrderDetailTableHeader";
import OrderDetailTableItem, {
  type OrderDetailTableItemProps,
} from "@/Presentation/Panel/Cart/Review/OrderDetailTableItem";

export type OrderDetailTableProps = {
  items: OrderDetailTableItemProps[];
  emptyMessage?: string;
};

const OrderDetailTable = ({
  items,
  emptyMessage = "اقلامی در سبد خرید وجود ندارد.",
}: OrderDetailTableProps) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <div className="min-w-max">
        <OrderDetailTableHeader />

        {items.length > 0 ? (
          items.map((item) => (
            <OrderDetailTableItem
              key={`${item.productId}-${item.providerId}-${item.colorId}-${item.sizeUnitId}`}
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

export default OrderDetailTable;
