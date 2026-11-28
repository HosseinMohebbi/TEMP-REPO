import Link from "next/link";
import OrderItem from "@/Presentation/Panel/StockOutboundManaging/OrderItem";
import OrdersContainerHeader from "@/Presentation/Panel/StockOutboundManaging/OrdersContainerHeader";
import OrdersContainerItem, {
  type OrdersContainerItemProps,
} from "@/Presentation/Panel/StockOutboundManaging/OrdersContainerItem";

export type OrdersContainerProps = {
  orderId: number;
  requesterName: string;
  orderDate: string;
  status: string;
  items: OrdersContainerItemProps[];
};

const OrdersContainer = ({
  orderId,
  requesterName,
  orderDate,
  status,
  items,
}: OrdersContainerProps) => {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <OrderItem
        requesterName={requesterName}
        orderDate={orderDate}
        status={status}
      />

      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <div className="min-w-max">
          <OrdersContainerHeader />
          {items.length > 0 ? (
            items.map((item) => (
              <OrdersContainerItem
                key={`${item.productCode}-${item.productName}`}
                {...item}
              />
            ))
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">
              قلمی برای این سفارش یافت نشد.
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Link
          href={`/panel/stockoutboundmanaging/order/${orderId}`}
          className="inline-flex h-10 items-center justify-center rounded-xl border border-border bg-white px-4 text-sm font-bold text-brand transition-colors hover:bg-surface"
        >
          مشاهده جزئیات
        </Link>
        <Link
          href={`/print/stockoutboundmanaging/${orderId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-border bg-white px-4 text-sm font-bold text-brand transition-colors hover:bg-surface"
        >
          چاپ رسید برداشت کالا
        </Link>
      </div>
    </div>
  );
};

export default OrdersContainer;
