/** Mirrors Beresan.API.Models.Stock.Response.GetProductSizesAndColorsStoragePositionResponse */
export interface GetProductSizesAndColorsStoragePositionPositionItem {
  id: number;
  storePosition: string;
  count: number;
}

export interface GetProductSizesAndColorsStoragePositionStockItem {
  id: number;
  stockName: string;
  totalCount: number;
  positions: GetProductSizesAndColorsStoragePositionPositionItem[];
}

export interface GetProductSizesAndColorsStoragePositionResponse {
  stocks: GetProductSizesAndColorsStoragePositionStockItem[];
  page: number;
  pageSize: number;
  pageCount: number;
  totalCount: number;
}
