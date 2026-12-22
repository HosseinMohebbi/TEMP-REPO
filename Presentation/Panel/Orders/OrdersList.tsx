import { cookies } from "next/headers";
import { connection } from "next/server";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import {
  getOrderStatusLabel,
  orderStatusToQueryValue,
  parseOrderStatus,
} from "@/Application/Orders/orderStatus";
import { GetAllOrdersService } from "@/Application/Orders/Services/GetAllOrdersService";
import { dateInputToIso, formatIsoDateFa } from "@/Application/utils/date";
import { toEnglishDigits } from "@/Application/utils/toPersianDigits";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ListContainer from "@/Presentation/Panel/Orders/ListContainer";
import type { ListItemsProps } from "@/Presentation/Panel/Orders/ListItems";
import type { OrdersPageSearchParams } from "@/Presentation/Panel/Orders/OrdersPage";
import PageSizeSelect from "@/Presentation/Panel/Orders/PageSizeSelect";
import Pagination from "@/Presentation/Panel/Orders/Pagination";
import TopBar from "@/Presentation/Panel/Orders/TopBar";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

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

function toApiDateTime(
  value: string,
  bound: "start" | "end",
): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return undefined;
  }

  try {
    if (bound === "start") {
      return dateInputToIso(trimmed);
    }

    const normalized = toEnglishDigits(trimmed).replace(/\//g, "-");
    const date = new Date(`${normalized}T23:59:59.999Z`);
    if (Number.isNaN(date.getTime())) {
      return undefined;
    }

    return date.toISOString();
  } catch {
    return undefined;
  }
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
  const searchQuery =
    params.searchQuery?.trim() || params.orderNumber?.trim() || "";
  const status = parseOrderStatus(params.status);
  const fromDate = params.fromDate?.trim() ?? "";
  const toDate = params.toDate?.trim() ?? "";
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
      FromDate: toApiDateTime(fromDate, "start"),
      ToDate: toApiDateTime(toDate, "end"),
      SearchQuery: searchQuery || undefined,
      Page: page,
      PageSize: pageCount,
    });

    orders = result.Items.map((item) => ({
      orderId: String(item.Id),
      orderDate: formatIsoDateFa(item.CreatedAt),
      orderQuantity: item.ProductCount,
      orderUnit: "عدد",
      orderItemQuantity: item.ItemCount,
      orderPaymentAmount: item.TotalCost,
      postCode: item.PostCode.trim(),
      orderStatus: getOrderStatusLabel(item.Status),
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
    searchQuery: searchQuery || undefined,
    status: status === "" ? undefined : orderStatusToQueryValue(status),
    fromDate: fromDate || undefined,
    toDate: toDate || undefined,
    pageCount: String(pageCount),
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <TopBar
        searchQuery={searchQuery}
        status={status}
        fromDate={fromDate}
        toDate={toDate}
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
