export interface GetCartBillProviderResponse {
  providerId: number;
  providerName: string;
  orderAmount: number;
  walletBalance: number;
  walletWithdrawableAmount: number;
  applicantPayableAmount: number;
  serviceCost: number;
}

export interface GetCartBillResponse {
  cartId: number;
  totalOrderAmount: number;
  walletWithdrawableAmount: number;
  applicantPayableAmount: number;
  totalServiceCost: number;
  bankPayableAmount: number;
  providers: GetCartBillProviderResponse[];
}
