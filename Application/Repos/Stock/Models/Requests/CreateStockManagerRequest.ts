export interface CreateStockManagerRequest {
  userId: number;
  startAt: string;
  endAt?: string | null;
}
