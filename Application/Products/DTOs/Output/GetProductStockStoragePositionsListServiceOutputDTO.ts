export interface GetProductStockStoragePositionItemServiceOutputDTO {
  StoragePositionId: number;
  StoragePositionName: string;
  Count: number;
}

export interface GetProductStockStoragePositionsListServiceOutputDTO {
  ProductId: number;
  ProductName: string;
  StockId: number;
  StockName: string;
  StoragePositions: GetProductStockStoragePositionItemServiceOutputDTO[];
}
