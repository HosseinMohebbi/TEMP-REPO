export interface GetProductAllStocksAndPositionsResponsePositionItem {
  id: number;
  name: string;
  count: number;
}

export interface GetProductAllStocksAndPositionsResponseStockItem {
  id: number;
  name: string;
  positions: GetProductAllStocksAndPositionsResponsePositionItem[];
}

export interface GetProductAllStocksAndPositionsResponseProductItem {
  id: number;
  name: string;
  productCode: string;
  pictureFileId: number;
  brandName: string;
  type: string;
  count: number;
  unitName: string;
  colorName: string;
  sizeName: string;
  stocks: GetProductAllStocksAndPositionsResponseStockItem[];
}

export interface GetProductAllStocksAndPositionsResponse {
  items: GetProductAllStocksAndPositionsResponseProductItem[];
}
