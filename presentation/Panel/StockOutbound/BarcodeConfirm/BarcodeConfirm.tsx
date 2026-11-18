import BarcodeInputs from "@/presentation/Panel/StockOutbound/BarcodeConfirm/BarcodeInputs";
import OrdersContainer from "@/presentation/Panel/StockOutbound/BarcodeConfirm/OrdersContainer";

type BarcodeConfirmProps = {
  id: string;
  peopleGroupId?: string;
};

const BarcodeConfirm = ({ id, peopleGroupId }: BarcodeConfirmProps) => {
  const orderId = Number(id);

  if (!Number.isFinite(orderId) || orderId <= 0) {
    return (
      <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
        شناسه سفارش نامعتبر است.
      </p>
    );
  }

  const parsedPeopleGroupId = peopleGroupId ? Number(peopleGroupId) : undefined;

  return (
    <div className="space-y-5">
      <BarcodeInputs
        orderId={orderId}
        peopleGroupId={
          parsedPeopleGroupId != null &&
          Number.isFinite(parsedPeopleGroupId) &&
          parsedPeopleGroupId > 0
            ? parsedPeopleGroupId
            : undefined
        }
      />
      <OrdersContainer orderId={orderId} />
    </div>
  );
};

export default BarcodeConfirm;
