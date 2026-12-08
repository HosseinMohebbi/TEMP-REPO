export interface GetProductStoragePositionsPositionItemDTO {
  Id: number;
  StorePosition: string;
  Count: number;
}

export interface GetProductStoragePositionsStockItemDTO {
  Id: number;
  StockName: string;
  TotalCount: number;
  Positions: GetProductStoragePositionsPositionItemDTO[];
}

export interface GetProductStoragePositionsServiceOutputDTO {
  Stocks: GetProductStoragePositionsStockItemDTO[];
  Page: number;
  PageSize: number;
  PageCount: number;
  TotalCount: number;
}
