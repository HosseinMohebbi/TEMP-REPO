export interface GetProductSizesAndColorsStoragePositionPositionItemDTO {
  Id: number;
  StorePosition: string;
  Count: number;
}

export interface GetProductSizesAndColorsStoragePositionStockItemDTO {
  Id: number;
  StockName: string;
  TotalCount: number;
  Positions: GetProductSizesAndColorsStoragePositionPositionItemDTO[];
}

export interface GetProductSizesAndColorsStoragePositionServiceOutputDTO {
  Stocks: GetProductSizesAndColorsStoragePositionStockItemDTO[];
  Page: number;
  PageSize: number;
  PageCount: number;
  TotalCount: number;
}
