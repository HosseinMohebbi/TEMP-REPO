export interface GetProductStockStoragePositionsListResponseStoragePositionItem {
  storagePositionId: number;
  storagePositionName: string;
  count: number;
}

export interface GetProductStockStoragePositionsListResponse {
  productId: number;
  productName: string;
  productCode: string | null;
  stockId: number;
  stockName: string;
  storagePositions: GetProductStockStoragePositionsListResponseStoragePositionItem[];
}
