export interface GetDepositHistoryItem {
  id: number;
  walletId: number;
  providerId: number;
  providerName: string;
  amount: number;
  isActive: boolean;
  createdAt: string;
}

export interface GetDepositHistoryResponse {
  deposits: GetDepositHistoryItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}
