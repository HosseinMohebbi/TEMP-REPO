import type { GetProductStocksListServiceInputDTO } from "../DTOs/Input/GetProductStocksListServiceInputDTO";
import type { GetProductStocksListServiceOutputDTO } from "../DTOs/Output/GetProductStocksListServiceOutputDTO";

export interface IGetProductStocksListService {
  GetByBarcode: (
    input: GetProductStocksListServiceInputDTO,
  ) => Promise<GetProductStocksListServiceOutputDTO>;
}
