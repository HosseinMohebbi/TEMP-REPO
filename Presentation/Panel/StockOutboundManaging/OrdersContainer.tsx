import LinkButton from "@/Presentation/Panel/StockOutboundManaging/LinkButton";
import OrderItem from "@/Presentation/Panel/StockOutboundManaging/OrderItem";
import OrdersContainerHeader from "@/Presentation/Panel/StockOutboundManaging/OrdersContainerHeader";
import OrdersContainerItem, {
  type OrdersContainerItemProps,
} from "@/Presentation/Panel/StockOutboundManaging/OrdersContainerItem";
import ApproveButton from "./ApproveButton";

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
        <LinkButton href={`/panel/stockoutboundmanaging/order/${orderId}`}>
          مشاهده جزئیات
        </LinkButton>
        <LinkButton
          href={`/print/stockoutboundmanaging/${orderId}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          چاپ رسید برداشت کالا
        </LinkButton>
        <ApproveButton disabled={false} label="تایید قطعی" orderId={orderId} />
      </div>
    </div>
  );
};

export default OrdersContainer;
