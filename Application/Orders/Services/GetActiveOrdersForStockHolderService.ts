import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetActiveOrdersForStockHolderInputDTO } from "../DTOs/Inputs/GetActiveOrdersForStockHolderInputDTO";
import type { GetActiveOrdersForStockHolderOutputDTO } from "../DTOs/Outputs/GetActiveOrdersForStockHolderOutputDTO";
import type { IGetActiveOrdersForStockHolderService } from "../Interfaces/IGetActiveOrdersForStockHolderService";

export class GetActiveOrdersForStockHolderService
  implements IGetActiveOrdersForStockHolderService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetActive = async (
    input: GetActiveOrdersForStockHolderInputDTO = {},
  ): Promise<GetActiveOrdersForStockHolderOutputDTO> => {
    const response = await this.repo.Order.GetActiveForStockHolder({
      peopleGroupId: input.PeopleGroupId,
      productName: input.ProductName,
      providerId: input.ProviderId,
      pricingPolicy: input.PricingPolicy,
      searchQuery: input.SearchQuery,
    });

    return {
      Orders: (response.orders ?? []).map((order) => ({
        Id: order.id,
        UserFirstName: order.userFirstName,
        CreatedAt: order.createdAt,
        Status: order.status,
        Items: (order.items ?? []).map((item) => ({
          Id: item.id,
          ProductId: item.productId,
          ProductName: item.productName,
          ProductCode: item.productCode ?? null,
          ProviderId: item.providerId,
          ProviderName: item.providerName,
          ColorName: item.colorName?.trim() || null,
          SizeName: item.sizeName?.trim() || null,
          Count: item.count,
          OurPrice: item.ourPrice,
          RealPrice: item.realPrice,
          PricingPolicy: item.pricingPolicy,
        })),
      })),
    };
  };
}
