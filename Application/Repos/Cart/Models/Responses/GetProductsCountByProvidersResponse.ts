export interface GetProductsCountByProvidersWalletResponse {
  depositWalletId: number;
  providerId: number;
  providerName: string;
  minProductCount: number;
  cartProductCount: number;
}

export interface GetProductsCountByProvidersResponse {
  providerDepositWallets: GetProductsCountByProvidersWalletResponse[];
}
