import type { GetOrderReceiverInfoOutputDTO } from "@/Application/Orders/DTOs/Outputs/GetOrderReceiverInfoOutputDTO";
import { GetOrderReceiverInfoService } from "@/Application/Orders/Services/GetOrderReceiverInfoService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ReceiverInfoItem from "@/Presentation/Panel/ShipmentApi/ReceiverInfoItem";
import TrackingCodeForm from "@/Presentation/Panel/ShipmentApi/TrackingCodeForm";

type ShipmentTrackingPageProps = {
  orderId: number;
};

function buildAddress(
  provinceName: string,
  cityName: string,
  address: string,
): string {
  return [provinceName, cityName, address]
    .filter((part) => part && part !== "ثبت نشده")
    .join("، ");
}

const ShipmentTrackingPage = async ({ orderId }: ShipmentTrackingPageProps) => {
  if (!Number.isFinite(orderId) || orderId <= 0) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
        شناسه سفارش نامعتبر است.
      </div>
    );
  }

  let info: GetOrderReceiverInfoOutputDTO;

  try {
    info = await new GetOrderReceiverInfoService(new HttpServer()).GetByOrderId({
      OrderId: orderId,
    });
  } catch (error) {
    return (
      <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
        {error instanceof Error
          ? error.message
          : "دریافت اطلاعات تحویل‌گیرنده ناموفق بود."}
      </p>
    );
  }

  const address = buildAddress(
    info.ProvinceName,
    info.CityName,
    info.Address,
  );

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <h2 className="text-base font-bold text-foreground">
          نشانی و محتوای درخواست
        </h2>
        <div className="mt-3">
          <ReceiverInfoItem
            title="کد سفارش"
            value={toPersianDigits(info.OrderCode)}
          />
          <ReceiverInfoItem
            title="نام درخواست‌کننده"
            value={info.RequesterName}
          />
          <ReceiverInfoItem
            title="شناسه دریافت‌کننده"
            value={info.ReceiverName}
          />
          <ReceiverInfoItem
            title="موبایل تحویل‌گیرنده"
            value={toPersianDigits(info.ReceiverPhoneNumber)}
          />
          <ReceiverInfoItem
            title="آدرس ارسال سفارش"
            value={address || "ثبت نشده"}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <h2 className="text-base font-bold text-foreground">
          ثبت کد رهگیری مرسوله
        </h2>
        <p className="mt-2 text-sm leading-7 text-muted">
          این سفارش به پست تحویل شد. کد رهگیری مرسوله برای درخواست‌کننده پیامک
          شد.
        </p>
        <div className="mt-4">
          <TrackingCodeForm orderId={orderId} />
        </div>
      </section>
    </div>
  );
};

export default ShipmentTrackingPage;
