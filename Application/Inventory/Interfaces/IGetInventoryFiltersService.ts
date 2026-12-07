import type { GetInventoryFiltersInputDTO } from "../DTOs/Inputs/GetInventoryFiltersInputDTO";
import type { GetInventoryFiltersOutputDTO } from "../DTOs/Outputs/GetInventoryFiltersOutputDTO";

export interface IGetInventoryFiltersService {
  GetFilters: (
    input?: GetInventoryFiltersInputDTO,
  ) => Promise<GetInventoryFiltersOutputDTO>;
}
