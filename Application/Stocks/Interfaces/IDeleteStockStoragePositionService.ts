import type { DeleteStockStoragePositionServiceOutputDTO } from "../DTOs/Output/DeleteStockStoragePositionServiceOutputDTO";

export interface IDeleteStockStoragePositionService {
  Delete: (
    storagePositionId: number,
  ) => Promise<DeleteStockStoragePositionServiceOutputDTO>;
}
