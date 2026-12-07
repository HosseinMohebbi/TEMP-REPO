export interface GetAllStocksResponse {
  stocks: GetAllStocksResponseStockItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}

export interface GetAllStocksResponseStoragePositionItem {
  id: number;
  name: string;
}

export interface GetAllStocksResponsePersonItem {
  id: number;
  name: string;
}

export interface GetAllStocksResponseStockItem {
  id: number;
  name: string;
  address: string;
  manager: GetAllStocksResponsePersonItem | null;
  storagePositions: GetAllStocksResponseStoragePositionItem[];
  keepers: GetAllStocksResponsePersonItem[];
}
