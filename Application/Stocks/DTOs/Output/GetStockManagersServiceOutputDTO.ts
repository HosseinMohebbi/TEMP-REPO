export interface GetStockManagerItemServiceOutputDTO {
  Id: number;
  UserId: number;
  Name: string;
  PhoneNumber: string;
  StartAt: string;
  EndAt: string | null;
  IsActive: boolean;
}

export interface GetStockManagersServiceOutputDTO {
  Items: GetStockManagerItemServiceOutputDTO[];
}
