import { GetApprovedOrdersService } from "@/Application/Orders/Services/GetApprovedOrdersService";
import { GetOrderService } from "@/Application/Orders/Services/GetOrderService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ListContainer from "@/Presentation/Panel/ShipmentApi/ListContainer";
import type { ListItemsProps } from "@/Presentation/Panel/ShipmentApi/ListItems";
import type { ShipmentApiPageSearchParams } from "@/Presentation/Panel/ShipmentApi/ShipmentApiPage";
import TopBar from "@/Presentation/Panel/ShipmentApi/TopBar";
import PageSizeSelect from "@/Presentation/Panel/Orders/PageSizeSelect";
import Pagination from "@/Presentation/Panel/Orders/Pagination";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;
const BASE_PATH = "/panel/shipment-api";

type ShipmentApiListProps = {
  searchParams: Promise<ShipmentApiPageSearchParams>;
};

function resolvePageCount(value: string | undefined): number {
  const parsed = Number(value);
  return PAGE_SIZE_OPTIONS.includes(
    parsed as (typeof PAGE_SIZE_OPTIONS)[number],
  )
    ? parsed
    : 10;
}

function displayText(value: string | undefined): string {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : "—";
}

const ShipmentApiList = async ({ searchParams }: ShipmentApiListProps) => {
  const params = await searchParams;
  const pageCount = resolvePageCount(params.pageCount);
  const orderCodeQuery = params.orderCodeQuery?.trim() ?? "";
  const phoneQuery = params.phoneQuery?.trim() ?? "";
  const peopleGroupIdValue = params.peopleGroupId?.trim() ?? "";
  const peopleGroupId = Number(peopleGroupIdValue);
  const page = Math.max(1, Number(params.page) || 1);

  let orders: ListItemsProps[] = [];
  let totalCount = 0;
  let currentPage = page;
  let errorMessage: string | null = null;

  try {
    const http = new HttpServer();
    const result = await new GetApprovedOrdersService(http).GetApproved({
      PeopleGroupId:
        Number.isFinite(peopleGroupId) && peopleGroupId > 0
          ? peopleGroupId
          : undefined,
      PhoneQuery: phoneQuery || undefined,
      OrderCodeQuery: orderCodeQuery || undefined,
      Page: page,
      PageSize: pageCount,
    });

    const requesterNames = await Promise.all(
      result.Items.map(async (item) => {
        try {
          const detail = await new GetOrderService(http).GetById({
            OrderId: item.Id,
          });
          return (
            detail.PeopleGroupName.trim() ||
            detail.UserName.trim() ||
            displayText(item.ReceiverName)
          );
        } catch {
          return displayText(item.ReceiverName);
        }
      }),
    );

    orders = result.Items.map((item, index) => ({
      orderId: item.Id,
      requesterName: requesterNames[index] ?? "—",
      receiverPhoneNumber: displayText(item.ReceiverPhoneNumber),
      provinceName: displayText(item.ProvinceName),
      cityName: displayText(item.CityName),
      address: displayText(item.Address),
    }));
    totalCount = result.TotalCount;
    currentPage = result.Page;
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت لیست سفارش‌های تأییدشده ناموفق بود.";
  }

  const query = {
    orderCodeQuery: orderCodeQuery || undefined,
    phoneQuery: phoneQuery || undefined,
    peopleGroupId:
      Number.isFinite(peopleGroupId) && peopleGroupId > 0
        ? String(peopleGroupId)
        : undefined,
    pageCount: String(pageCount),
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <TopBar
        orderCodeQuery={orderCodeQuery}
        phoneQuery={phoneQuery}
        peopleGroupId={
          Number.isFinite(peopleGroupId) && peopleGroupId > 0
            ? String(peopleGroupId)
            : ""
        }
        pageCount={pageCount}
      />

      <div className="mt-5">
        <PageSizeSelect
          pageCount={pageCount}
          query={query}
          basePath={BASE_PATH}
        />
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
        basePath={BASE_PATH}
      />
    </div>
  );
};

export default ShipmentApiList;
