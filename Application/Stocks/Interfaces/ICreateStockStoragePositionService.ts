import type { CreateStockStoragePositionServiceInputDTO } from "../DTOs/Input/CreateStockStoragePositionServiceInputDTO";
import type { CreateStockStoragePositionServiceOutputDTO } from "../DTOs/Output/CreateStockStoragePositionServiceOutputDTO";

export interface ICreateStockStoragePositionService {
  Create: (
    input: CreateStockStoragePositionServiceInputDTO,
  ) => Promise<CreateStockStoragePositionServiceOutputDTO>;
}
