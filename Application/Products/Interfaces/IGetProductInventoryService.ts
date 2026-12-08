import type { GetProductInventoryServiceInputDTO } from "../DTOs/Input/GetProductInventoryServiceInputDTO";
import type { GetProductInventoryServiceOutputDTO } from "../DTOs/Output/GetProductInventoryServiceOutputDTO";

export interface IGetProductInventoryService {
  GetInventory: (
    input: GetProductInventoryServiceInputDTO,
  ) => Promise<GetProductInventoryServiceOutputDTO>;
}
