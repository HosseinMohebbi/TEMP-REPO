export interface GetProductStocksListResponseStockItem {
  stockId: number;
  stockName: string;
  address: string;
  count: number;
}

export interface GetProductStocksListResponse {
  productId: number;
  productName: string;
  productCode: string | null;
  stocks: GetProductStocksListResponseStockItem[];
}
