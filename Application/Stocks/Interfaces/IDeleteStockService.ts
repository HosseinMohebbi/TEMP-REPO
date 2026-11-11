import type { DeleteStockServiceOutputDTO } from "../DTOs/Output/DeleteStockServiceOutputDTO";

export interface IDeleteStockService {
  Delete: (stockId: number) => Promise<DeleteStockServiceOutputDTO>;
}
