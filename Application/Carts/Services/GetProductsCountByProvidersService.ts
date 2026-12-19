import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type GetProductsCountByProvidersItemServiceOutputDTO = {
  DepositWalletId: number;
  ProviderId: number;
  ProviderName: string;
  Min: number;
  Count: number;
};

export type GetProductsCountByProvidersServiceOutputDTO = {
  Items: GetProductsCountByProvidersItemServiceOutputDTO[];
};

export class GetProductsCountByProvidersService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Get = async (): Promise<GetProductsCountByProvidersServiceOutputDTO> => {
    const response = await this.repo.Cart.GetProductsCountByProviders();

    return {
      Items: (response.providerDepositWallets ?? [])
        .map((item) => ({
          DepositWalletId: Number(item.depositWalletId) || 0,
          ProviderId: Number(item.providerId) || 0,
          ProviderName:
            item.providerName?.trim() ||
            (Number(item.providerId) > 0
              ? `تأمین‌کننده #${item.providerId}`
              : "تأمین‌کننده"),
          Min: Math.max(0, Math.floor(Number(item.minProductCount) || 0)),
          Count: Math.max(0, Math.floor(Number(item.cartProductCount) || 0)),
        }))
        .filter((item) => item.ProviderId > 0),
    };
  };
}
