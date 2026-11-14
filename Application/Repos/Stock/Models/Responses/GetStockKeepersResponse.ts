export interface GetStockKeepersResponse {
  keepers: GetStockKeepersResponseItem[] | null;
  page: number;
  pageCount: number;
  totalCount: number;
}

export interface GetStockKeepersResponseItem {
  id: number;
  userId: number;
  userName: string;
  fullName: string;
  stockId: number;
  stockName: string;
  startAt: string;
  endAt: string | null;
}
