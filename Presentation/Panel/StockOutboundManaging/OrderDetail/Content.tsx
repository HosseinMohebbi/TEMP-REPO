import { GetOrderFullDetailService } from "@/Application/Orders/Services/GetOrderFullDetailService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ProductsContainer from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ProductsContainer";
import type { ProductListItemProps } from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ProductListItem";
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
  let userDetail: {
    PeopleGroupName: string;
    PeopleGroupCode: string | null;
    FullName: string;
    PhoneNumber: string;
    CityName: string;
    ProvinceName: string;
    PostalCode: string | null;
    Address: string;
  } | null = null;

  try {
    const result = await new GetOrderFullDetailService(
      new HttpServer(),
    ).GetById({ OrderId: orderId });

    items = result.Items.map((item) => ({
      productName: item.ProductName || "—",
      productCode: item.ProductCode || "—",
      providerName: item.ProviderName || "—",
      requestCount: item.Count,
      unit: item.Unit || "—",
      colorName: item.ColorName || "—",
      size: item.Size || "—",
      technicalDetails: item.TechnicalDetails || "—",
    }));
    userDetail = result.UserDetail;
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت جزئیات سفارش ناموفق بود.";
  }

  if (errorMessage || !userDetail) {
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
          propleGroupName={userDetail.PeopleGroupName || "—"}
          peopleGroupCode={userDetail.PeopleGroupCode || "—"}
          ordererUserName={userDetail.FullName || "—"}
          ordererUserPhoneNumber={userDetail.PhoneNumber || "—"}
          cityName={userDetail.CityName || "—"}
          provinceName={userDetail.ProvinceName || "—"}
          postalCode={userDetail.PostalCode || "—"}
          adress={userDetail.Address || "—"}
        />
        <FinancialDetail />
      </div>
    </div>
  );
};

export default Content;
