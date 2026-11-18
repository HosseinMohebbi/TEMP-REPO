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
    });

    return {
      Orders: (response.orders ?? []).map((order) => {
        const rawOrder = order as typeof order & Record<string, unknown>;

        return {
          Id: Number(rawOrder.id ?? rawOrder.Id ?? 0),
          UserFirstName: String(
            rawOrder.userFirstName ?? rawOrder.UserFirstName ?? "",
          ),
          CreatedAt: String(rawOrder.createdAt ?? rawOrder.CreatedAt ?? ""),
          Status: Number(rawOrder.status ?? rawOrder.Status ?? 0) as never,
          Items: (order.items ?? (rawOrder.Items as typeof order.items) ?? []).map(
            (item) => {
              const rawItem = item as typeof item & Record<string, unknown>;

              return {
                Id: Number(rawItem.id ?? rawItem.Id ?? 0),
                ProductId: Number(rawItem.productId ?? rawItem.ProductId ?? 0),
                ProductName: String(
                  rawItem.productName ?? rawItem.ProductName ?? "",
                ),
                ProviderId: Number(
                  rawItem.providerId ?? rawItem.ProviderId ?? 0,
                ),
                ProviderName: String(
                  rawItem.providerName ?? rawItem.ProviderName ?? "",
                ),
                Count: Number(rawItem.count ?? rawItem.Count ?? 0),
                OurPrice:
                  rawItem.ourPrice != null || rawItem.OurPrice != null
                    ? Number(rawItem.ourPrice ?? rawItem.OurPrice)
                    : null,
                RealPrice:
                  rawItem.realPrice != null || rawItem.RealPrice != null
                    ? Number(rawItem.realPrice ?? rawItem.RealPrice)
                    : null,
                PricingPolicy: Number(
                  rawItem.pricingPolicy ?? rawItem.PricingPolicy ?? 0,
                ) as never,
              };
            },
          ),
        };
      }),
    };
  };
}
