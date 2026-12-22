import ListHeader from "@/Presentation/Panel/Orders/ListHeader";
import ListItems, {
  type ListItemsProps,
} from "@/Presentation/Panel/Orders/ListItems";

type ListContainerProps = {
  orders: ListItemsProps[];
};

const ListContainer = ({ orders }: ListContainerProps) => {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-white">
      <div className="w-full min-w-[72rem]">
        <ListHeader />
        {orders.length > 0 ? (
          orders.map((order) => <ListItems key={order.orderId} {...order} />)
        ) : (
          <p className="px-4 py-8 text-center text-sm text-muted">
            سفارشی یافت نشد.
          </p>
        )}
      </div>
    </div>
  );
};

export default ListContainer;
