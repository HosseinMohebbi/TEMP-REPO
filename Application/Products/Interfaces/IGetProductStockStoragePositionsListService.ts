import type { GetProductStockStoragePositionsListServiceInputDTO } from "../DTOs/Input/GetProductStockStoragePositionsListServiceInputDTO";
import type { GetProductStockStoragePositionsListServiceOutputDTO } from "../DTOs/Output/GetProductStockStoragePositionsListServiceOutputDTO";

export interface IGetProductStockStoragePositionsListService {
  GetByProductAndStock: (
    input: GetProductStockStoragePositionsListServiceInputDTO,
  ) => Promise<GetProductStockStoragePositionsListServiceOutputDTO>;
}
