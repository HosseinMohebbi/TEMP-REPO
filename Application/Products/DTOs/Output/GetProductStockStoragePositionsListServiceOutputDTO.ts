export interface GetProductStockStoragePositionItemServiceOutputDTO {
  StoragePositionId: number;
  StoragePositionName: string;
  Count: number;
}

export interface GetProductStockStoragePositionsListServiceOutputDTO {
  ProductId: number;
  ProductName: string;
  ProductCode: string | null;
  StockId: number;
  StockName: string;
  StoragePositions: GetProductStockStoragePositionItemServiceOutputDTO[];
}
