import type { GetOrderFullDetailServiceOutputDTO } from "@/Application/Orders/DTOs/Outputs/GetOrderFullDetailServiceOutputDTO";
import { GetOrderFullDetailService } from "@/Application/Orders/Services/GetOrderFullDetailService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ItemsTable from "@/Presentation/Panel/Orders/OrderDetail/ItemsTable";
import ReceiverSection from "@/Presentation/Panel/Orders/OrderDetail/ReceiverSection";
import RecipientsTable from "@/Presentation/Panel/Orders/OrderDetail/RecipientsTable";

type OrderDetailPageProps = {
  orderId: number;
};

const OrderDetailPage = async ({ orderId }: OrderDetailPageProps) => {
  if (!Number.isFinite(orderId) || orderId <= 0) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
        شناسه سفارش نامعتبر است.
      </div>
    );
  }

  let result: GetOrderFullDetailServiceOutputDTO;

  try {
    result = await new GetOrderFullDetailService(new HttpServer()).GetById({
      OrderId: orderId,
    });
  } catch (error) {
    return (
      <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
        {error instanceof Error
          ? error.message
          : "دریافت جزئیات سفارش ناموفق بود."}
      </p>
    );
  }

  return (
    <div className="space-y-5">
      <ItemsTable items={result.Items} />
      <RecipientsTable recipients={result.Recipients} />
      <ReceiverSection receiver={result.Receiver} />
    </div>
  );
};

export default OrderDetailPage;
