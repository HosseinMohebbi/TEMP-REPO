import { cookies } from "next/headers";
import { connection } from "next/server";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import {
  orderStatusToQueryValue,
  parseOrderStatus,
} from "@/Application/Orders/orderStatus";
import { GetAllOrdersService } from "@/Application/Orders/Services/GetAllOrdersService";
import { formatIsoDateFa } from "@/Application/utils/date";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ListContainer from "@/Presentation/Panel/Orders/ListContainer";
import type { ListItemsProps } from "@/Presentation/Panel/Orders/ListItems";
import type { OrdersPageSearchParams } from "@/Presentation/Panel/Orders/OrdersPage";
import PageSizeSelect from "@/Presentation/Panel/Orders/PageSizeSelect";
import Pagination from "@/Presentation/Panel/Orders/Pagination";
import TopBar from "@/Presentation/Panel/Orders/TopBar";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.NEEDPAYMENT]: "نیاز به پرداخت",
  [OrderStatus.PENDING]: "در انتظار",
  [OrderStatus.PAID]: "پرداخت‌شده",
  [OrderStatus.APPROVED]: "تأیید شده",
  [OrderStatus.SENT]: "در حال توزیع",
  [OrderStatus.REJECTED]: "رد شده",
  [OrderStatus.CANCELLED]: "لغو شده",
};

type OrdersListProps = {
  searchParams: Promise<OrdersPageSearchParams>;
};

function resolvePageCount(value: string | undefined): number {
  const parsed = Number(value);
  return PAGE_SIZE_OPTIONS.includes(
    parsed as (typeof PAGE_SIZE_OPTIONS)[number],
  )
    ? parsed
    : 10;
}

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

const OrdersList = async ({ searchParams }: OrdersListProps) => {
  const params = await searchParams;
  const pageCount = resolvePageCount(params.pageCount);
  const orderNumber = params.orderNumber?.trim() ?? "";
  const status = parseOrderStatus(params.status);
  const page = Math.max(1, Number(params.page) || 1);

  let orders: ListItemsProps[] = [];
  let totalCount = 0;
  let currentPage = page;
  let errorMessage: string | null = null;

  try {
    const result = await new GetAllOrdersService(
      await createHttpWithAuth(),
    ).GetAll({
      Status: status === "" ? undefined : status,
      Page: page,
      PageSize: pageCount,
    });

    const items = orderNumber
      ? result.Items.filter((item) =>
          String(item.Id).includes(
            orderNumber.replace(/\D/g, "") || orderNumber,
          ),
        )
      : result.Items;

    orders = items.map((item) => ({
      orderId: String(item.Id),
      orderDate: formatIsoDateFa(item.CreatedAt),
      orderQuantity: item.ProductCount,
      orderUnit: "عدد",
      orderItemQuantity: item.ItemCount,
      orderPaymentAmount: item.TotalCost,
      orderStatus: ORDER_STATUS_LABELS[item.Status] ?? String(item.Status),
      orderRecipientName: item.UserName || "—",
    }));
    totalCount = result.TotalCount;
    currentPage = result.Page;
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت لیست سفارش‌ها ناموفق بود.";
  }

  const query = {
    orderNumber: orderNumber || undefined,
    status: status === "" ? undefined : orderStatusToQueryValue(status),
    pageCount: String(pageCount),
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <TopBar
        orderNumber={orderNumber}
        status={status}
        pageCount={pageCount}
      />

      <div className="mt-5">
        <PageSizeSelect pageCount={pageCount} query={query} />
      </div>

      {errorMessage ? (
        <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-3">
        <ListContainer orders={orders} />
      </div>

      <Pagination
        page={currentPage}
        pageCount={pageCount}
        totalCount={totalCount}
        query={query}
      />
    </div>
  );
};

export default OrdersList;
