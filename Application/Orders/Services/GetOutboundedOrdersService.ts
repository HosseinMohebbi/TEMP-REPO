import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetOutboundedOrdersServiceInputDTO } from "../DTOs/Inputs/GetOutboundedOrdersServiceInputDTO";
import type { GetOutboundedOrdersServiceOutputDTO } from "../DTOs/Outputs/GetOutboundedOrdersServiceOutputDTO";
import type { IGetOutboundedOrdersService } from "../Interfaces/IGetOutboundedOrdersService";

const orNotFound = (value: string | null | undefined) => {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : "یافت نشد";
};

export class GetOutboundedOrdersService implements IGetOutboundedOrdersService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetOutbounded = async (
    input: GetOutboundedOrdersServiceInputDTO = {},
  ): Promise<GetOutboundedOrdersServiceOutputDTO> => {
    const response = await this.repo.Order.GetOutboundedOrders({
      peopleGroupId: input.PeopleGroupId,
      productName: input.ProductName,
      providerId: input.ProviderId,
      pricingPolicy: input.PricingPolicy,
      searchQuery: input.SearchQuery,
    });

    return {
      Orders: (response.orders ?? []).map((order) => ({
        Id: order.id,
        UserFirstName: orNotFound(order.userFirstName),
        PeopleGroupId: order.peopleGroupId,
        PeopleGroupName: orNotFound(order.peopleGroupName),
        CreatedAt: order.createdAt,
        Status: order.status,
        Items: (order.items ?? []).map((item) => ({
          Id: item.id,
          ProductId: item.productId,
          ProductName: orNotFound(item.productName),
          ProductCode: item.productCode?.trim()
            ? item.productCode
            : "یافت نشد",
          ProviderId: item.providerId,
          ProviderName: orNotFound(item.providerName),
          ColorId: item.colorId,
          ColorName: orNotFound(item.colorName),
          SizeUnitId: item.sizeUnitId,
          SizeName: orNotFound(item.sizeName),
          Count: item.count,
          OurPrice: item.ourPrice,
          RealPrice: item.realPrice,
          PricingPolicy: item.pricingPolicy,
        })),
      })),
    };
  };
}
