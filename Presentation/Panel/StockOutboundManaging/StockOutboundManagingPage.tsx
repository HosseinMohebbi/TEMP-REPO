import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import { StockOutboundStatus } from "@/Application/Domain/Enums/StockOutboundStatus";
import { GetOutboundedOrdersService } from "@/Application/Orders/Services/GetOutboundedOrdersService";
import { formatIsoDateFa } from "@/Application/utils/date";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import FilterBar, {
  type FilterBarSearchParams,
} from "@/Presentation/Panel/StockOutboundManaging/FilterBar";
import OrdersContainer from "@/Presentation/Panel/StockOutboundManaging/OrdersContainer";
import type { OrdersContainerProps } from "@/Presentation/Panel/StockOutboundManaging/OrdersContainer";

const OUTBOUND_STATUS_LABELS: Record<StockOutboundStatus, string> = {
  [StockOutboundStatus.PENDING]: "در انتظار تأیید",
  [StockOutboundStatus.REJECTED]: "رد شده",
  [StockOutboundStatus.APPROVED]: "تأیید شده",
  [StockOutboundStatus.ONGOING]: "در حال انجام",
};

const PRICING_POLICY_LABELS: Record<PricingPolicy, string> = {
  [PricingPolicy.FREE]: "رایگان",
  [PricingPolicy.DISCOUNT]: "تخفیف‌دار",
};

export type StockOutboundManagingPageSearchParams = FilterBarSearchParams;

type StockOutboundManagingPageProps = {
  searchParams?: StockOutboundManagingPageSearchParams;
};

function parsePricingPolicy(
  value: string | undefined,
): PricingPolicy | undefined {
  if (!value) {
    return undefined;
  }

  const asNumber = Number(value);
  if (Number.isFinite(asNumber) && asNumber in PricingPolicy) {
    return asNumber as PricingPolicy;
  }

  const upper = value.trim().toUpperCase();
  if (upper === "FREE") {
    return PricingPolicy.FREE;
  }
  if (upper === "DISCOUNT") {
    return PricingPolicy.DISCOUNT;
  }

  return undefined;
}

const StockOutboundManagingPage = async ({
  searchParams = {},
}: StockOutboundManagingPageProps) => {
  const peopleGroupId = searchParams.peopleGroupId
    ? Number(searchParams.peopleGroupId)
    : undefined;
  const productName = searchParams.productName?.trim() || undefined;
  const providerId = searchParams.providerId
    ? Number(searchParams.providerId)
    : undefined;
  const pricingPolicy = parsePricingPolicy(searchParams.pricingPolicy);

  let orders: OrdersContainerProps[] = [];
  let errorMessage: string | null = null;

  try {
    const result = await new GetOutboundedOrdersService(
      new HttpServer(),
    ).GetOutbounded({
      PeopleGroupId:
        peopleGroupId != null && Number.isFinite(peopleGroupId)
          ? peopleGroupId
          : undefined,
      ProductName: productName,
      ProviderId:
        providerId != null && Number.isFinite(providerId)
          ? providerId
          : undefined,
      PricingPolicy: pricingPolicy,
    });

    orders = result.Orders.map((order) => ({
      orderId: order.Id,
      requesterName:
        order.PeopleGroupName || order.UserFirstName || "—",
      orderDate: formatIsoDateFa(order.CreatedAt),
      status: OUTBOUND_STATUS_LABELS[order.Status] ?? String(order.Status),
      items: order.Items.map((item) => ({
        productName: item.ProductName || "—",
        productCode: item.ProductCode || String(item.ProductId),
        providerName: item.ProviderName || "—",
        requestCount: item.Count,
        unit: "عدد",
        itemCount: item.Count,
        pricingPolicyLabel:
          PRICING_POLICY_LABELS[item.PricingPolicy] ??
          String(item.PricingPolicy),
        productValue: item.RealPrice ?? item.OurPrice ?? 0,
      })),
    }));
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت سفارش‌های دارای حواله خروج ناموفق بود.";
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <FilterBar searchParams={searchParams} />
      </div>

      {errorMessage ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </p>
      ) : null}

      {orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <OrdersContainer key={order.orderId} {...order} />
          ))}
        </div>
      ) : !errorMessage ? (
        <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
          سفارشی برای نمایش یافت نشد.
        </div>
      ) : null}
    </div>
  );
};

export default StockOutboundManagingPage;
