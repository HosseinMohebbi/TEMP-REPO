import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import OrdererUserDetailItem from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/OrdererUserDetailItem";

type OrdererUserDetailProps = {
  propleGroupName: string;
  peopleGroupCode: string;
  ordererUserName: string;
  ordererUserPhoneNumber: string;
  cityName: string;
  provinceName: string;
  postalCode: string;
  adress: string;
};

const OrdererUserDetail = ({
  propleGroupName,
  peopleGroupCode,
  ordererUserName,
  ordererUserPhoneNumber,
  cityName,
  provinceName,
  postalCode,
  adress,
}: OrdererUserDetailProps) => {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground sm:text-lg">
        مشخصات تحویل‌گیرنده
      </h2>

      <div className="grid gap-4 border-b border-dashed border-border py-3 sm:grid-cols-2">
        <OrdererUserDetailItem title="نام گروه" value={propleGroupName} />
        <OrdererUserDetailItem
          title="شناسه گروه"
          value={toPersianDigits(peopleGroupCode)}
        />
      </div>

      <div className="grid gap-4 border-b border-dashed border-border py-3 sm:grid-cols-2">
        <OrdererUserDetailItem
          title="نام فرد تحویل گیرنده"
          value={ordererUserName}
        />
        <OrdererUserDetailItem
          title="شماره موبایل تحویل گیرنده"
          value={toPersianDigits(ordererUserPhoneNumber)}
        />
      </div>

      <div className="grid gap-4 border-b border-dashed border-border py-3 sm:grid-cols-2">
        <OrdererUserDetailItem title="استان" value={provinceName} />
        <OrdererUserDetailItem title="شهر" value={cityName} />
      </div>

      <div className="border-b border-dashed border-border py-3">
        <OrdererUserDetailItem
          title="کد پستی"
          value={
            !postalCode || postalCode === "—"
              ? "ثبت نشده"
              : toPersianDigits(postalCode)
          }
        />
      </div>

      <div className="py-3">
        <OrdererUserDetailItem title="نشانی" value={adress} />
      </div>
    </div>
  );
};

export default OrdererUserDetail;
