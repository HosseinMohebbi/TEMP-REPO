import type { GetAllInventoryRequest } from "@/Application/Repos/Inventory/Models/Requests/GetAllInventoryRequest";
import type { GetInventoryFiltersRequest } from "@/Application/Repos/Inventory/Models/Requests/GetInventoryFiltersRequest";
import type { GetInventorySummaryRequest } from "@/Application/Repos/Inventory/Models/Requests/GetInventorySummaryRequest";
import type { GetAllInventoryResponse } from "@/Application/Repos/Inventory/Models/Responses/GetAllInventoryResponse";
import type { GetInventoryFiltersResponse } from "@/Application/Repos/Inventory/Models/Responses/GetInventoryFiltersResponse";
import type { GetInventorySummaryResponse } from "@/Application/Repos/Inventory/Models/Responses/GetInventorySummaryResponse";

export interface IInventoryRepository {
  GetAll: (
    request?: GetAllInventoryRequest,
  ) => Promise<GetAllInventoryResponse>;
  GetSummary: (
    request?: GetInventorySummaryRequest,
  ) => Promise<GetInventorySummaryResponse>;
  GetFilters: (
    request?: GetInventoryFiltersRequest,
  ) => Promise<GetInventoryFiltersResponse>;
}
