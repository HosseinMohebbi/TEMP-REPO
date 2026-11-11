export interface CreateStockManagerServiceInputDTO {
  StockId: number;
  UserId: number;
  StartAt: string;
  EndAt?: string | null;
}
