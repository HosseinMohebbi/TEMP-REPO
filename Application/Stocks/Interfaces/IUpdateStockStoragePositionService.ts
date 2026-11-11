import type { UpdateStockStoragePositionServiceInputDTO } from "../DTOs/Input/UpdateStockStoragePositionServiceInputDTO";
import type { UpdateStockStoragePositionServiceOutputDTO } from "../DTOs/Output/UpdateStockStoragePositionServiceOutputDTO";

export interface IUpdateStockStoragePositionService {
  Update: (
    input: UpdateStockStoragePositionServiceInputDTO,
  ) => Promise<UpdateStockStoragePositionServiceOutputDTO>;
}
