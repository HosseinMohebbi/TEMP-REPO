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

export interface GetAllStocksResponseStockKeeperItem {
  id: number;
  name?: string;
  fullName?: string;
}

export interface GetAllStocksResponseStockItem {
  id: number;
  name: string;
  address: string;
  managerUserId?: number | null;
  storagePositions: GetAllStocksResponseStoragePositionItem[];
  keepers?: GetAllStocksResponseStockKeeperItem[];
  managers?: GetAllStocksResponseStockKeeperItem[];
}
