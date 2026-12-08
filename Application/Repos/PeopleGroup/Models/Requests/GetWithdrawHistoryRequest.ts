export interface GetWithdrawHistoryRequest {
  startDate?: string;
  endDate?: string;
  minAmount?: number;
  maxAmount?: number;
  pageNumber?: number;
  pageSize?: number;
}
