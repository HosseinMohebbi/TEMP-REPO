import type { GetOrderFullDetailReceiverServiceOutputDTO } from "@/Application/Orders/DTOs/Outputs/GetOrderFullDetailServiceOutputDTO";
import { displayOrderDetailValue } from "./display";

type ReceiverSectionProps = {
  receiver: GetOrderFullDetailReceiverServiceOutputDTO;
};

function ReceiverField({ title, value }: { title: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-muted">{title}</p>
      <p className="mt-1 break-words text-sm font-bold text-foreground">
        {value}
      </p>
    </div>
  );
}

const ReceiverSection = ({ receiver }: ReceiverSectionProps) => {
  return (
    <section className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground">
        مشخصات تحویل گیرنده
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ReceiverField
          title="نام و نام خانوادگی تحویل گیرنده"
          value={receiver.FullName}
        />
        <ReceiverField
          title="شماره تماس"
          value={displayOrderDetailValue(receiver.PhoneNumber)}
        />
        <ReceiverField title="استان" value={receiver.ProvinceName} />
        <ReceiverField title="شهرستان" value={receiver.CityName} />
        <ReceiverField
          title="کد پستی"
          value={displayOrderDetailValue(receiver.PostalCode)}
        />
        <ReceiverField title="آدرس" value={receiver.Address} />
      </div>
    </section>
  );
};

export default ReceiverSection;
