import type { GetStockManagersServiceOutputDTO } from "../DTOs/Output/GetStockManagersServiceOutputDTO";

export interface IGetStockManagersService {
  GetByStockId: (stockId: number) => Promise<GetStockManagersServiceOutputDTO>;
}
