import OrdersListContainer from "@/presentation/Panel/StockOutbound/BarcodeConfirm/OrdersListContainer";

type OrdersContainerProps = {
  orderId: number;
};

const OrdersContainer = ({ orderId }: OrdersContainerProps) => {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground sm:text-lg">
        اقلام جمع‌آوری‌شده
      </h2>

      <OrdersListContainer orderId={orderId} />
    </div>
  );
};

export default OrdersContainer;
