import type { UpdateStockServiceInputDTO } from "../DTOs/Input/UpdateStockServiceInputDTO";
import type { UpdateStockServiceOutputDTO } from "../DTOs/Output/UpdateStockServiceOutputDTO";

export interface IUpdateStockService {
  Update: (
    input: UpdateStockServiceInputDTO,
  ) => Promise<UpdateStockServiceOutputDTO>;
}
