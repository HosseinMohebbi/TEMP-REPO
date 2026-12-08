import type { GetAllProductsCountAndStoragePositionsServiceInputDTO } from "../DTOs/Input/GetAllProductsCountAndStoragePositionsServiceInputDTO";
import type { GetAllProductsCountAndStoragePositionsServiceOutputDTO } from "../DTOs/Output/GetAllProductsCountAndStoragePositionsServiceOutputDTO";

export interface IGetAllProductsCountAndStoragePositionsService {
  GetAll: (
    input?: GetAllProductsCountAndStoragePositionsServiceInputDTO,
  ) => Promise<GetAllProductsCountAndStoragePositionsServiceOutputDTO>;
}
