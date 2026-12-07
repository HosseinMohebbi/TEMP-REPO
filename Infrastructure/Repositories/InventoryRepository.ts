import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import type { IInventoryRepository } from "@/Application/Repos/Inventory/Interface/IInventoryRepository";
import type { GetAllInventoryRequest } from "@/Application/Repos/Inventory/Models/Requests/GetAllInventoryRequest";
import type { GetInventoryFiltersRequest } from "@/Application/Repos/Inventory/Models/Requests/GetInventoryFiltersRequest";
import type { GetInventorySummaryRequest } from "@/Application/Repos/Inventory/Models/Requests/GetInventorySummaryRequest";
import type {
  GetAllInventoryResponse,
  GetAllInventoryResponseItem,
} from "@/Application/Repos/Inventory/Models/Responses/GetAllInventoryResponse";
import type { GetInventoryFiltersResponse } from "@/Application/Repos/Inventory/Models/Responses/GetInventoryFiltersResponse";
import type { GetInventorySummaryResponse } from "@/Application/Repos/Inventory/Models/Responses/GetInventorySummaryResponse";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";
import {
  inventoryFilters,
  inventoryItems,
  inventorySummary,
} from "@/Infrastructure/Repositories/InventoryCatalog";

function toPricingPolicyQueryValue(policy: PricingPolicy): string {
  return PricingPolicy[policy] ?? String(policy);
}

function filterInventoryItems(
  request: GetAllInventoryRequest,
): GetAllInventoryResponseItem[] {
  const productName = request.productName?.trim().toLowerCase() ?? "";
  const productCode = request.productCode?.trim().toLowerCase() ?? "";

  return inventoryItems.filter((item) => {
    if (
      productName &&
      !item.productName.toLowerCase().includes(productName)
    ) {
      return false;
    }

    if (
      productCode &&
      !item.productCode.toLowerCase().includes(productCode)
    ) {
      return false;
    }

    if (request.providerId != null && item.providerId !== request.providerId) {
      return false;
    }

    if (
      request.storagePositionId != null &&
      !item.storagePositions.some(
        (position) => position.id === request.storagePositionId,
      )
    ) {
      return false;
    }

    if (
      request.pricingPolicy != null &&
      item.pricingPolicy !== request.pricingPolicy
    ) {
      return false;
    }

    return true;
  });
}

function paginateInventoryItems(
  items: GetAllInventoryResponseItem[],
  request: GetAllInventoryRequest,
): GetAllInventoryResponse {
  const page = Math.max(1, request.page ?? 1);
  const pageCount = Math.max(1, request.pageCount ?? 10);
  const start = (page - 1) * pageCount;

  return {
    items: items.slice(start, start + pageCount),
    page,
    pageCount,
    totalCount: items.length,
  };
}

export class InventoryRepository implements IInventoryRepository {
  constructor(private readonly _http: IHttpMethod) {}

  GetAll = async (
    request: GetAllInventoryRequest = {},
  ): Promise<GetAllInventoryResponse> => {
    const url = new URL(backendUrl("/api/Inventory/getall"));

    if (request.productName) {
      url.searchParams.set("ProductName", request.productName);
    }
    if (request.productCode) {
      url.searchParams.set("ProductCode", request.productCode);
    }
    if (request.providerId != null) {
      url.searchParams.set("ProviderId", String(request.providerId));
    }
    if (request.storagePositionId != null) {
      url.searchParams.set(
        "StoragePositionId",
        String(request.storagePositionId),
      );
    }
    if (request.pricingPolicy != null) {
      url.searchParams.set(
        "PricingPolicy",
        toPricingPolicyQueryValue(request.pricingPolicy),
      );
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageCount != null) {
      url.searchParams.set("PageCount", String(request.pageCount));
    }

    try {
      const response = await this._http.Fetch(url.toString());
      const payload = (await response.json()) as Record<string, unknown>;

      if (response.ok) {
        const data = (payload.data ??
          payload.Data ??
          {}) as Record<string, unknown>;
        const rawItems = (data.items ??
          data.Items ??
          []) as GetAllInventoryResponseItem[];

        return {
          items: Array.isArray(rawItems) ? rawItems : [],
          page: Number(data.page ?? data.Page ?? request.page ?? 1),
          pageCount: Number(
            data.pageCount ?? data.PageCount ?? request.pageCount ?? 10,
          ),
          totalCount: Number(data.totalCount ?? data.TotalCount ?? 0),
        };
      }
    } catch {
      // Backend Inventory endpoints are not available yet.
    }

    return paginateInventoryItems(filterInventoryItems(request), request);
  };

  GetSummary = async (
    _request: GetInventorySummaryRequest = {},
  ): Promise<GetInventorySummaryResponse> => {
    try {
      const response = await this._http.Fetch(
        backendUrl("/api/Inventory/getsummary"),
      );
      const payload = (await response.json()) as Record<string, unknown>;

      if (response.ok) {
        const data = (payload.data ??
          payload.Data ??
          payload) as Record<string, unknown>;

        return {
          orderableCount: Number(
            data.orderableCount ?? data.OrderableCount ?? 0,
          ),
          currentCount: Number(data.currentCount ?? data.CurrentCount ?? 0),
          outboundCount: Number(data.outboundCount ?? data.OutboundCount ?? 0),
          inboundCount: Number(data.inboundCount ?? data.InboundCount ?? 0),
        };
      }
    } catch {
      // Backend Inventory endpoints are not available yet.
    }

    return inventorySummary;
  };

  GetFilters = async (
    _request: GetInventoryFiltersRequest = {},
  ): Promise<GetInventoryFiltersResponse> => {
    try {
      const response = await this._http.Fetch(
        backendUrl("/api/Inventory/getfilters"),
      );
      const payload = (await response.json()) as Record<string, unknown>;

      if (response.ok) {
        const data = (payload.data ??
          payload.Data ??
          payload) as Record<string, unknown>;

        return {
          providers: Array.isArray(data.providers ?? data.Providers)
            ? ((data.providers ??
                data.Providers) as GetInventoryFiltersResponse["providers"])
            : [],
          storagePositions: Array.isArray(
            data.storagePositions ?? data.StoragePositions,
          )
            ? ((data.storagePositions ??
                data.StoragePositions) as GetInventoryFiltersResponse["storagePositions"])
            : [],
          pricingPolicies: Array.isArray(
            data.pricingPolicies ?? data.PricingPolicies,
          )
            ? ((data.pricingPolicies ??
                data.PricingPolicies) as GetInventoryFiltersResponse["pricingPolicies"])
            : [],
        };
      }
    } catch {
      // Backend Inventory endpoints are not available yet.
    }

    return inventoryFilters;
  };
}
