import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetOutboundServiceInputDTO } from "../DTOs/Input/GetOuntboundReceiptSerivceInputDTO";
import type { GetOutboundReceiptOutputDTO } from "../DTOs/Output/GetOutboundServiceOutputDTO";
import type { IGetOutboundReceiptService } from "../Interfaces/IGetOutboundReceiptService";

const fullName = (name: string, lastName: string) =>
  `${name ?? ""} ${lastName ?? ""}`.trim();

export class GetOutboundReceiptService implements IGetOutboundReceiptService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetOutboundReceipt = async (
    input: GetOutboundServiceInputDTO,
  ): Promise<GetOutboundReceiptOutputDTO> => {
    if (!Number.isFinite(input.OutboundId) || input.OutboundId <= 0) {
      throw new Error("شناسه خروج انبار نامعتبر است.");
    }

    const response = await this.repo.Stock.GetOutboundReceipt(input.OutboundId);

    return {
      CreatedDate: new Date(response.createdAt),
      OrdererId: response.ordererUser.id,
      OrdererName: fullName(
        response.ordererUser.name,
        response.ordererUser.lastName,
      ),
      OrderId: response.orderId,
      ApproverName: fullName(
        response.approvedBy.name,
        response.approvedBy.lastName,
      ),
      ProductsCount: response.items.length,
      TotalOrdersCount: response.productCount,
      OutboundId: response.outboundId,
      Items: (response.items ?? []).map((item) => ({
        Id: item.id,
        ProductName: "",
        PRoductCode: item.productCode ?? "",
        Count: item.count,
        ColorName: item.color?.name ?? "",
        SizeName: item.size?.name ?? "",
        Detail: item.detail ?? "",
        StockName: item.stock?.name ?? "",
        Position: item.stock?.position?.name ?? "",
      })),
    };
  };
}
