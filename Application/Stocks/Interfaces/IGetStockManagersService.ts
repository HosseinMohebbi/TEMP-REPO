import type { GetStockManagersServiceInputDTO } from "../DTOs/Input/GetStockManagersServiceInputDTO";
import type { GetStockManagersServiceOutputDTO } from "../DTOs/Output/GetStockManagersServiceOutputDTO";

export interface IGetStockManagersService {
  GetAll: (
    input?: GetStockManagersServiceInputDTO,
  ) => Promise<GetStockManagersServiceOutputDTO>;
}
