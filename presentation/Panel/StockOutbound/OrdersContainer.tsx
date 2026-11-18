import CustomButton from "@/presentation/Panel/StockOutbound/CustomButton";
import OrderItem from "@/presentation/Panel/StockOutbound/OrderItem";
import OrdersContainerHeader from "@/presentation/Panel/StockOutbound/OrdersContainerHeader";
import OrdersContainerItem, {
  type OrdersContainerItemProps,
} from "@/presentation/Panel/StockOutbound/OrdersContainerItem";

export type OrdersContainerProps = {
  requesterName: string;
  orderDate: string;
  status: string;
  items: OrdersContainerItemProps[];
  onConfirm?: () => void;
  onViewDetails?: () => void;
};

const OrdersContainer = ({
  requesterName,
  orderDate,
  status,
  items,
  onConfirm,
  onViewDetails,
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
        <CustomButton variant="outline" onClick={onViewDetails}>
          مشاهده جزئیات
        </CustomButton>
        <CustomButton variant="primary" onClick={onConfirm}>
          تأیید خروج قطعی
        </CustomButton>
      </div>
    </div>
  );
};

export default OrdersContainer;
