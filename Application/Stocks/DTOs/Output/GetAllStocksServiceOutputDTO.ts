export interface GetAllStocksStoragePositionItemServiceOutputDTO {
  Id: number;
  Name: string;
}

export interface GetAllStocksPersonItemServiceOutputDTO {
  Id: number;
  Name: string;
}

export interface GetAllStocksItemServiceOutputDTO {
  Id: number;
  Name: string;
  Address: string;
  ManagerUserId: number | null;
  Manager: GetAllStocksPersonItemServiceOutputDTO | null;
  StoragePositions: GetAllStocksStoragePositionItemServiceOutputDTO[];
  Keepers: GetAllStocksPersonItemServiceOutputDTO[];
}

export interface GetAllStocksServiceOutputDTO {
  Items: GetAllStocksItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
}
