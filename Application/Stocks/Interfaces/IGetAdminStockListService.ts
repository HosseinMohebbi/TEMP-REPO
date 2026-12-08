import type { GetAdminStockListServiceInputDTO } from "../DTOs/Input/GetAdminStockListServiceInputDTO";
import type { GetAdminStockListServiceOutputDTO } from "../DTOs/Output/GetAdminStockListServiceOutputDTO";

export interface IGetAdminStockListService {
  GetList: (
    input?: GetAdminStockListServiceInputDTO,
  ) => Promise<GetAdminStockListServiceOutputDTO>;
}
