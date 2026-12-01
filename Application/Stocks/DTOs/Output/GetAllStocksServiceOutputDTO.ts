export interface GetAllStocksStoragePositionItemServiceOutputDTO {
  Id: number;
  Name: string;
}

export interface GetAllStocksManagerItemServiceOutputDTO {
  Id: number;
  Name: string;
}

export interface GetAllStocksItemServiceOutputDTO {
  Id: number;
  Name: string;
  Address: string;
  ManagerUserId: number | null;
  StoragePositions: GetAllStocksStoragePositionItemServiceOutputDTO[];
  Managers: GetAllStocksManagerItemServiceOutputDTO[];
}

export interface GetAllStocksServiceOutputDTO {
  Items: GetAllStocksItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
}
