import { Suspense } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { Package, Truck, Inbox, Boxes } from "lucide-react";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { GetInventorySummaryService } from "@/Application/Inventory/Services/GetInventorySummaryService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import AdminStockFallback from "@/Presentation/Panel/AdminStock/AdminStockFallback";
import AdminStockList from "@/Presentation/Panel/AdminStock/AdminStockList";
import CountCard from "@/Presentation/Panel/AdminStock/CountCard";

export type AdminStockPageSearchParams = {
  page?: string;
  pageCount?: string;
  productName?: string;
  productCode?: string;
  providerId?: string;
  storagePositionId?: string;
  pricingPolicy?: string;
};

type AdminStockPageProps = {
  searchParams: Promise<AdminStockPageSearchParams>;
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

const AdminStockPage = async ({ searchParams }: AdminStockPageProps) => {
  let orderableCount = 0;
  let currentCount = 0;
  let outboundCount = 0;
  let inboundCount = 0;

  try {
    const summary = await new GetInventorySummaryService(
      await createHttpWithAuth(),
    ).GetSummary();

    orderableCount = summary.OrderableCount;
    currentCount = summary.CurrentCount;
    outboundCount = summary.OutboundCount;
    inboundCount = summary.InboundCount;
  } catch {
    // Count cards stay at zero when summary is unavailable.
  }

  const countCards = [
    {
      title: "تعداد کالای قابل سفارش",
      count: orderableCount,
      color: "bg-[#e8f1f8]",
      icon: <Boxes className="size-5" strokeWidth={1.8} />,
    },
    {
      title: "موجودی فعلی",
      count: currentCount,
      color: "bg-[#f8efe6]",
      icon: <Package className="size-5" strokeWidth={1.8} />,
    },
    {
      title: "تعداد ارسال شده تا کنون",
      count: outboundCount,
      color: "bg-[#f3eef8]",
      icon: <Truck className="size-5" strokeWidth={1.8} />,
    },
    {
      title: "تعداد رسید شده تا کنون",
      count: inboundCount,
      color: "bg-[#e8f3ef]",
      icon: <Inbox className="size-5" strokeWidth={1.8} />,
    },
  ] as const;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {countCards.map((card) => (
          <CountCard
            key={card.title}
            title={card.title}
            count={card.count}
            color={card.color}
            icon={card.icon}
          />
        ))}
      </div>

      <Suspense fallback={<AdminStockFallback />}>
        <AdminStockList searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default AdminStockPage;
