import type { DeleteStockManagerServiceOutputDTO } from "../DTOs/Output/DeleteStockManagerServiceOutputDTO";

export interface IDeleteStockManagerService {
  Delete: (stockManagerId: number) => Promise<DeleteStockManagerServiceOutputDTO>;
}
