import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetInventoryFiltersInputDTO } from "../DTOs/Inputs/GetInventoryFiltersInputDTO";
import type { GetInventoryFiltersOutputDTO } from "../DTOs/Outputs/GetInventoryFiltersOutputDTO";
import type { IGetInventoryFiltersService } from "../Interfaces/IGetInventoryFiltersService";

export class GetInventoryFiltersService implements IGetInventoryFiltersService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetFilters = async (
    _input: GetInventoryFiltersInputDTO = {},
  ): Promise<GetInventoryFiltersOutputDTO> => {
    const response = await this.repo.Inventory.GetFilters();

    return {
      Providers: (response.providers ?? []).map((item) => {
        const raw = item as typeof item & Record<string, unknown>;
        return {
          Id: Number(raw.id ?? raw.Id ?? 0),
          Name: String(raw.name ?? raw.Name ?? ""),
        };
      }),
      StoragePositions: (response.storagePositions ?? []).map((item) => {
        const raw = item as typeof item & Record<string, unknown>;
        return {
          Id: Number(raw.id ?? raw.Id ?? 0),
          Name: String(raw.name ?? raw.Name ?? ""),
        };
      }),
      PricingPolicies: (response.pricingPolicies ?? []).map((item) => {
        const raw = item as typeof item & Record<string, unknown>;
        return {
          Id: Number(raw.id ?? raw.Id ?? 0) as typeof item.id,
          Name: String(raw.name ?? raw.Name ?? ""),
        };
      }),
    };
  };
}
