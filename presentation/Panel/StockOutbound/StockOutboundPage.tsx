import { cookies } from "next/headers";
import { connection } from "next/server";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";
import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { GetActiveOrdersForStockHolderService } from "@/Application/Orders/Services/GetActiveOrdersForStockHolderService";
import { formatIsoDateFa } from "@/Application/utils/date";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import FilterBar, {
  type FilterBarSearchParams,
} from "@/presentation/Panel/StockOutbound/FilterBar";
import OrdersContainer from "@/presentation/Panel/StockOutbound/OrdersContainer";
import type { OrdersContainerProps } from "@/presentation/Panel/StockOutbound/OrdersContainer";

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.NEEDPAYMENT]: "نیاز به پرداخت",
  [OrderStatus.PENDING]: "در انتظار تایید مدیر",
  [OrderStatus.PAID]: "پرداخت‌شده",
  [OrderStatus.APPROVED]: "تأیید شده",
  [OrderStatus.SENT]: "در حال توزیع",
  [OrderStatus.REJECTED]: "رد شده",
  [OrderStatus.CANCELLED]: "لغو شده",
};

const PRICING_POLICY_LABELS: Record<PricingPolicy, string> = {
  [PricingPolicy.FREE]: "رایگان",
  [PricingPolicy.DISCOUNT]: "تخفیف‌دار",
};

export type StockOutboundPageSearchParams = FilterBarSearchParams;

type StockOutboundPageProps = {
  searchParams?: StockOutboundPageSearchParams;
};

async function createHttpWithAuth(): Promise<IHttpMethod> {
  await connection();
  const accessToken = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value;
  const http = new HttpServer();

  return {
    Fetch: async (url, options) => {
      const headers = new Headers(options?.headers);

      if (
        accessToken &&
        !headers.has("Authorization") &&
        !headers.has("authorization")
      ) {
        headers.set("Authorization", `Bearer ${accessToken}`);
      }

      return http.Fetch(url, {
        ...options,
        headers,
      });
    },
  };
}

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

const StockOutboundPage = async ({
  searchParams = {},
}: StockOutboundPageProps) => {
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
    const result = await new GetActiveOrdersForStockHolderService(
      await createHttpWithAuth(),
    ).GetActive({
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
      requesterName: order.UserFirstName || "—",
      orderDate: formatIsoDateFa(order.CreatedAt),
      status: ORDER_STATUS_LABELS[order.Status] ?? String(order.Status),
      items: order.Items.map((item) => ({
        productName: item.ProductName || "—",
        productCode: String(item.ProductId),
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
        : "دریافت سفارش‌های فعال انباردار ناموفق بود.";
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
          {orders.map((order, index) => (
            <OrdersContainer
              key={`${order.requesterName}-${order.orderDate}-${index}`}
              {...order}
            />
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

export default StockOutboundPage;
