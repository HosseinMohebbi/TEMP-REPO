export interface GetPeopleGroupWalletBalanceDepositItem {
  depositId: number;
  amount: number;
  withdrawnAmount: number;
  remainingAmount: number;
  isActive: boolean;
  createdAt: string;
}

export interface GetPeopleGroupWalletBalanceResponse {
  peopleGroupId: number;
  providerId: number;
  balance: number;
  deposits: GetPeopleGroupWalletBalanceDepositItem[];
}
