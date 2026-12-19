export interface GetDepositHistoryItem {
  id: number;
  depositId: number;
  providerId: number;
  providerName: string;
  amount: number;
  withdrawnAmount: number;
  remainingAmount: number;
  isActive: boolean;
  createdAt: string;
}

export interface GetDepositHistoryResponse {
  deposits: GetDepositHistoryItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}
