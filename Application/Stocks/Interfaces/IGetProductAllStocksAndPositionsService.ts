import type { GetProductAllStocksAndPositionsServiceInputDTO } from "../DTOs/Input/GetProductAllStocksAndPositionsServiceInputDTO";
import type { GetProductAllStocksAndPositionsServiceOutputDTO } from "../DTOs/Output/GetProductAllStocksAndPositionsServiceOutputDTO";

export interface IGetProductAllStocksAndPositionsService {
  GetByProductId: (
    input: GetProductAllStocksAndPositionsServiceInputDTO,
  ) => Promise<GetProductAllStocksAndPositionsServiceOutputDTO>;
}
