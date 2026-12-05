import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetOrderOutboundItemsServiceInputDTO } from "../DTOs/Input/GetOrderOutboundItemsServiceInputDTO";
import type { GetOrderOutboundItemsServiceOutputDTO } from "../DTOs/Output/GetOrderOutboundItemsServiceOutputDTO";
import type { IGetOrderOutboundItemsService } from "../Interfaces/IGetOrderOutboundItemsService";

export class GetOrderOutboundItemsService
  implements IGetOrderOutboundItemsService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetByOrderId = async (
    input: GetOrderOutboundItemsServiceInputDTO,
  ): Promise<GetOrderOutboundItemsServiceOutputDTO> => {
    if (!Number.isFinite(input.OrderId) || input.OrderId <= 0) {
      throw new Error("شناسه سفارش نامعتبر است.");
    }

    const response = await this.repo.Stock.GetOrderOutboundItems({
      orderId: input.OrderId,
    });

    return {
      StockOutboundId: response.stockOutboundId,
      Items: (response.items ?? []).map((item) => ({
        Id: item.id,
        ProductId: item.productId,
        Name: item.name,
        ProductCode: item.productCode ?? null,
        Provider: item.provider,
        StoragePosition: item.storagePosition,
        Stock: item.stock,
        ColorId: item.colorId,
        ColorName: item.colorName,
        SizeUnitId: item.sizeUnitId,
        SizeName: item.sizeName,
        Count: item.count,
      })),
    };
  };
}
