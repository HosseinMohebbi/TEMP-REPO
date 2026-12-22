import { GetOrderFullDetailService } from "@/Application/Orders/Services/GetOrderFullDetailService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ProductsContainer from "@/Presentation/Panel/StockOutbound/OrderDetail/ProductsContainer";
import type { ProductListItemProps } from "@/Presentation/Panel/StockOutbound/OrderDetail/ProductListItem";
import OrdererUserDetail from "./OrdererUserDetail";
import FinancialDetail from "./FinancialDetail";

type ContentProps = {
  params: Promise<{ id: string }>;
};

const Content = async ({ params }: ContentProps) => {
  const { id } = await params;
  const orderId = Number(id);

  if (!Number.isFinite(orderId) || orderId <= 0) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
        شناسه سفارش نامعتبر است.
      </div>
    );
  }

  let errorMessage: string | null = null;
  let items: ProductListItemProps[] = [];
  let receiver: {
    FullName: string;
    PhoneNumber: string;
    CityName: string;
    ProvinceName: string;
    PostalCode: string;
    Address: string;
  } | null = null;

  try {
    const result = await new GetOrderFullDetailService(
      new HttpServer(),
    ).GetById({ OrderId: orderId });

    items = result.Items.map((item) => ({
      productName: item.ProductName || "—",
      productCode: "—",
      providerName: item.ProviderName || "—",
      requestCount: Number(item.Count) || 0,
      unit: item.UnitName || "—",
      colorName: item.ColorName || "—",
      size: item.SizeName || "—",
      technicalDetails: "—",
    }));
    receiver = result.Receiver;
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت جزئیات سفارش ناموفق بود.";
  }

  if (errorMessage || !receiver) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-red-700 shadow-sm">
        {errorMessage ?? "دریافت جزئیات سفارش ناموفق بود."}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <ProductsContainer items={items} />
      <div className="grid gap-5 lg:grid-cols-2">
        <OrdererUserDetail
          propleGroupName="—"
          peopleGroupCode="—"
          ordererUserName={receiver.FullName || "—"}
          ordererUserPhoneNumber={receiver.PhoneNumber || "—"}
          cityName={receiver.CityName || "—"}
          provinceName={receiver.ProvinceName || "—"}
          postalCode={receiver.PostalCode || "—"}
          adress={receiver.Address || "—"}
        />
        <FinancialDetail />
      </div>
    </div>
  );
};

export default Content;
