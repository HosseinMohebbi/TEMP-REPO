export interface GetProductStocksListItemServiceOutputDTO {
  StockId: number;
  StockName: string;
  Address: string;
  Count: number;
}

export interface GetProductStocksListServiceOutputDTO {
  ProductId: number;
  ProductName: string;
  ProductCode: string | null;
  Stocks: GetProductStocksListItemServiceOutputDTO[];
}
