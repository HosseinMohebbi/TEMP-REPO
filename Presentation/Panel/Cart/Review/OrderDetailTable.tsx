import type { GetCartReviewPageItemServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartReviewPageServiceOutputDTO";
import OrderDetailTableHeader from "@/Presentation/Panel/Cart/Review/OrderDetailTableHeader";
import OrderDetailTableItem from "@/Presentation/Panel/Cart/Review/OrderDetailTableItem";

export type OrderDetailTableProps = {
  items: GetCartReviewPageItemServiceOutputDTO[];
  emptyMessage?: string;
};

const OrderDetailTable = ({
  items,
  emptyMessage = "اقلامی در سبد خرید وجود ندارد.",
}: OrderDetailTableProps) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <div className="w-full min-w-max">
        <OrderDetailTableHeader />

        {items.length > 0 ? (
          items.map((item) => (
            <OrderDetailTableItem key={item.CartItemId} {...item} />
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
