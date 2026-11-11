export interface GetStockStoragePositionItemServiceOutputDTO {
  Id: number;
  Name: string;
}

export interface GetStockStoragePositionsServiceOutputDTO {
  Items: GetStockStoragePositionItemServiceOutputDTO[];
}
