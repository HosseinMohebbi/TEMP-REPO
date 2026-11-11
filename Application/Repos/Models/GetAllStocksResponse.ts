export type GetAllStocksStoragePositionItemResponse = {
  id: number;
  name: string;
};

export type GetAllStocksManagerItemResponse = {
  id: number;
  name: string;
};

export type GetAllStocksItemResponse = {
  id: number;
  name: string;
  address: string;
  storagePositions: GetAllStocksStoragePositionItemResponse[] | null;
  managers: GetAllStocksManagerItemResponse[] | null;
};

export type GetAllStocksResponse = {
  stocks: GetAllStocksItemResponse[] | null;
  page: number;
  pageCount: number;
  totalCount: number;
};
