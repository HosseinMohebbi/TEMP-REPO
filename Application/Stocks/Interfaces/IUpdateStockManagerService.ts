import type { UpdateStockManagerServiceInputDTO } from "../DTOs/Input/UpdateStockManagerServiceInputDTO";
import type { UpdateStockManagerServiceOutputDTO } from "../DTOs/Output/UpdateStockManagerServiceOutputDTO";

export interface IUpdateStockManagerService {
  Update: (
    input: UpdateStockManagerServiceInputDTO,
  ) => Promise<UpdateStockManagerServiceOutputDTO>;
}
