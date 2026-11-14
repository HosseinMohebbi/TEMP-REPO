export interface GetStockManagerItemServiceOutputDTO {
  Id: number;
  UserId: number;
  UserName: string;
  FullName: string;
  StockId: number;
  StockName: string;
  StartAt: string;
  EndAt: string | null;
  IsActive: boolean;
}

export interface GetStockManagersServiceOutputDTO {
  Items: GetStockManagerItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
}
