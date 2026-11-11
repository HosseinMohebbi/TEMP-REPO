export type GetStockStoragePositionItemResponse = {
  id: number;
  name: string;
};

export type GetStockStoragePositionsResponse = {
  storagePositions: GetStockStoragePositionItemResponse[] | null;
};
