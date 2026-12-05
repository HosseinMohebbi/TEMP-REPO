import { cookies } from "next/headers";
import { connection } from "next/server";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { GetAllInventoryService } from "@/Application/Inventory/Services/GetAllInventoryService";
import { GetInventoryFiltersService } from "@/Application/Inventory/Services/GetInventoryFiltersService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import type { AdminStockPageSearchParams } from "@/Presentation/Panel/AdminStock/AdminStockPage";
import ListContainer from "@/Presentation/Panel/AdminStock/ListContainer";
import type { ListItemsProps } from "@/Presentation/Panel/AdminStock/ListItems";
import PageSizeSelect from "@/Presentation/Panel/AdminStock/PageSizeSelect";
import Pagination from "@/Presentation/Panel/AdminStock/Pagination";
import TopBar from "@/Presentation/Panel/AdminStock/TopBar";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

type AdminStockListProps = {
  searchParams: Promise<AdminStockPageSearchParams>;
};

function resolvePageCount(value: string | undefined): number {
  const parsed = Number(value);
  return PAGE_SIZE_OPTIONS.includes(
    parsed as (typeof PAGE_SIZE_OPTIONS)[number],
  )
    ? parsed
    : 10;
}

function parseOptionalId(value: string | undefined): number | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

function parsePricingPolicy(
  value: string | undefined,
): PricingPolicy | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  const asNumber = Number(value);
  if (asNumber === PricingPolicy.FREE || asNumber === PricingPolicy.DISCOUNT) {
    return asNumber;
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

const AdminStockList = async ({ searchParams }: AdminStockListProps) => {
  const params = await searchParams;
  const pageCount = resolvePageCount(params.pageCount);
  const productName = params.productName?.trim() ?? "";
  const productCode = params.productCode?.trim() ?? "";
  const providerId = parseOptionalId(params.providerId);
  const storagePositionId = parseOptionalId(params.storagePositionId);
  const pricingPolicy = parsePricingPolicy(params.pricingPolicy);
  const page = Math.max(1, Number(params.page) || 1);

  let items: ListItemsProps[] = [];
  let totalCount = 0;
  let currentPage = page;
  let errorMessage: string | null = null;
  let providers: Awaited<
    ReturnType<GetInventoryFiltersService["GetFilters"]>
  >["Providers"] = [];
  let storagePositions: Awaited<
    ReturnType<GetInventoryFiltersService["GetFilters"]>
  >["StoragePositions"] = [];
  let pricingPolicies: Awaited<
    ReturnType<GetInventoryFiltersService["GetFilters"]>
  >["PricingPolicies"] = [];

  try {
    const http = await createHttpWithAuth();
    const [filters, result] = await Promise.all([
      new GetInventoryFiltersService(http).GetFilters(),
      new GetAllInventoryService(http).GetAll({
        ProductName: productName || undefined,
        ProductCode: productCode || undefined,
        ProviderId: providerId,
        StoragePositionId: storagePositionId,
        PricingPolicy: pricingPolicy,
        Page: page,
        PageSize: pageCount,
      }),
    ]);

    providers = filters.Providers;
    storagePositions = filters.StoragePositions;
    pricingPolicies = filters.PricingPolicies;

    items = result.Items.map((item) => ({
      id: item.Id,
      productId: item.ProductId,
      productName: item.ProductName,
      productCode: item.ProductCode,
      pictureFileId: item.PictureFileId,
      stockName: item.StockName,
      currentCount: item.CurrentCount,
      orderableCount: item.OrderableCount,
      unitName: item.UnitName,
      storagePositions: item.StoragePositions.map((position) => ({
        id: position.Id,
        name: position.Name,
      })),
    }));
    totalCount = result.TotalCount;
    currentPage = result.Page;
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت لیست موجودی ناموفق بود.";
  }

  const query = {
    productName: productName || undefined,
    productCode: productCode || undefined,
    providerId: providerId != null ? String(providerId) : undefined,
    storagePositionId:
      storagePositionId != null ? String(storagePositionId) : undefined,
    pricingPolicy:
      pricingPolicy != null ? String(pricingPolicy) : undefined,
    pageCount: String(pageCount),
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <TopBar
        productName={productName}
        productCode={productCode}
        providerId={providerId}
        storagePositionId={storagePositionId}
        pricingPolicy={pricingPolicy ?? ""}
        pageCount={pageCount}
        providers={providers}
        storagePositions={storagePositions}
        pricingPolicies={pricingPolicies}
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
        <ListContainer items={items} />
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

export default AdminStockList;
