import type { GetStockStoragePositionsServiceOutputDTO } from "../DTOs/Output/GetStockStoragePositionsServiceOutputDTO";

export interface IGetStockStoragePositionsService {
  GetByStockId: (
    stockId: number,
  ) => Promise<GetStockStoragePositionsServiceOutputDTO>;
}
