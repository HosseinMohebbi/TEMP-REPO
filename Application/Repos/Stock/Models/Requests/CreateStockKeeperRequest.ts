export interface CreateStockKeeperRequest {
  userId: number;
  startAt: string;
  endAt?: string | null;
}
