export interface GetProductStockStoragePositionsListResponseStoragePositionItem {
  storagePositionId: number;
  storagePositionName: string;
  count: number;
}

export interface GetProductStockStoragePositionsListResponse {
  productId: number;
  productName: string;
  stockId: number;
  stockName: string;
  storagePositions: GetProductStockStoragePositionsListResponseStoragePositionItem[];
}
