import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAllOrdersForOutboundingInputDTO } from "../DTOs/Inputs/GetAllOrdersForOutboundingInputDTO";
import type { GetAllOrdersForOutboundingOutputDTO } from "../DTOs/Outputs/GetAllOrdersForOutboundingOutputDTO";
import type { IGetAllOrdersForOutboundingService } from "../Interfaces/IGetAllOrdersForOutboundingService";

export class GetAllOrdersForOutboundingService
  implements IGetAllOrdersForOutboundingService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetAllOrdersForOutboundingInputDTO,
  ): Promise<GetAllOrdersForOutboundingOutputDTO> => {
    const response = await this.repo.Stock.GetOrderItemsForStockOutbounding({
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
        ColorId: item.colorId ?? 0,
        ColorName: item.colorName ?? "",
        SizeUnitId: item.sizeUnitId ?? 0,
        SizeName: item.sizeName ?? "",
        Count: item.count,
        StockOutboundCount: item.stockOutboundCount,
        RemainingCount: item.remainingCount,
        Status: item.status,
      })),
    };
  };
}
