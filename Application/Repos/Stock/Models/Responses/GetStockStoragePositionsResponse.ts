export interface GetStockStoragePositionsResponse {
  storagePositions: GetStockStoragePositionsResponseStoragePositionItem[];
}

export interface GetStockStoragePositionsResponseStoragePositionItem {
  id: number;
  name: string;
}
