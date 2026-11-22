import { cookies } from "next/headers";
import { connection } from "next/server";
import { Package, Truck } from "lucide-react";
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
import CountCard from "@/Presentation/Panel/Orders/CountCard";
import ListContainer from "@/Presentation/Panel/Orders/ListContainer";
import type { ListItemsProps } from "@/Presentation/Panel/Orders/ListItems";
import PageSizeSelect from "@/Presentation/Panel/Orders/PageSizeSelect";
import Pagination from "@/Presentation/Panel/Orders/Pagination";
import TopBar from "@/Presentation/Panel/Orders/TopBar";
import { DocumentIcon } from "@/Presentation/Svgs/DocumentIcon";
import { ShieldIcon } from "@/Presentation/Svgs/ShieldIcon";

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

const COUNT_CARDS = [
  {
    title: "کل سفارش های دریافتی",
    count: 20,
    color: "bg-[#e8f3ef]",
    subText: "تمام سفارش‌های ثبت‌شده",
    icon: <DocumentIcon className="size-5" />,
  },
  {
    title: "تعداد سفارش های در انتظار تایید مدیر",
    count: 3,
    color: "bg-[#f3eef8]",
    subText: "نیازمند تایید حواله",
    icon: <ShieldIcon className="size-5" />,
  },
  {
    title: "تعداد سفارش های در صف انبار",
    count: 3,
    color: "bg-[#f8efe6]",
    subText: "در انتظار رسیدگی",
    icon: <Package className="size-5" strokeWidth={1.8} />,
  },
  {
    title: "تعداد سفارش های آماده ارسال",
    count: 3,
    color: "bg-[#e8f1f8]",
    subText: "در انتظار ثبت کد رهگیری",
    icon: <Truck className="size-5" strokeWidth={1.8} />,
  },
] as const;

export type OrdersPageSearchParams = {
  page?: string;
  pageCount?: string;
  orderNumber?: string;
  status?: string;
};

type OrdersPageProps = {
  searchParams?: OrdersPageSearchParams;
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

const OrdersPage = async ({ searchParams = {} }: OrdersPageProps) => {
  const pageCount = resolvePageCount(searchParams.pageCount);
  const orderNumber = searchParams.orderNumber?.trim() ?? "";
  const status = parseOrderStatus(searchParams.status);
  const page = Math.max(1, Number(searchParams.page) || 1);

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
          String(item.Id).includes(orderNumber.replace(/\D/g, "") || orderNumber),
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
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {COUNT_CARDS.map((card) => (
          <CountCard
            key={card.title}
            title={card.title}
            count={card.count}
            color={card.color}
            icon={card.icon}
            subText={card.subText}
          />
        ))}
      </div>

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
    </div>
  );
};

export default OrdersPage;
