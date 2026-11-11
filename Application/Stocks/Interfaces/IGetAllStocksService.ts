import type { GetAllStocksServiceInputDTO } from "../DTOs/Input/GetAllStocksServiceInputDTO";
import type { GetAllStocksServiceOutputDTO } from "../DTOs/Output/GetAllStocksServiceOutputDTO";

export interface IGetAllStocksService {
  GetAll: (
    input?: GetAllStocksServiceInputDTO,
  ) => Promise<GetAllStocksServiceOutputDTO>;
}
