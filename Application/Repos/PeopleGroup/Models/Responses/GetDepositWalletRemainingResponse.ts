export interface GetDepositWalletRemainingResponse {
  depositId: number;
  peopleGroupId: number;
  providerId: number;
  providerName: string;
  amount: number;
  withdrawnAmount: number;
  remainingAmount: number;
  isActive: boolean;
  createdAt: string;
}
