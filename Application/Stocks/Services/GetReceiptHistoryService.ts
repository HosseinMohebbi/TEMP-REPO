import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetReceiptHistoryServiceInputDTO } from "../DTOs/Input/GetReceiptHistoryServiceInputDTO";
import type { GetReceiptHistoryServiceOutputDTO } from "../DTOs/Output/GetReceiptHistoryServiceOutputDTO";
import type { IGetReceiptHistoryService } from "../Interfaces/IGetReceiptHistoryService";

export class GetReceiptHistoryService implements IGetReceiptHistoryService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetHistory = async (
    input: GetReceiptHistoryServiceInputDTO,
  ): Promise<GetReceiptHistoryServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه محصول نامعتبر است.");
    }

    const page = Math.max(1, Math.floor(Number(input.Page) || 1));
    const pageSize = Math.max(1, Math.floor(Number(input.PageSize) || 10));

    const response = await this.repo.Stock.GetInboundHistory({
      productId: input.ProductId,
      page,
      pageSize,
    });

    return {
      Items: (response.items ?? []).map((item) => ({
        Id: item.id,
        ProviderName: item.providerName ?? "",
        ReceiptCreatedAt: item.receiptCreatedAt ?? "",
        ReceiptCode: item.rceiptCode ?? "",
        Count: item.count ?? 0,
        ProductSizeUnit: item.productSizeUnit ?? "",
        ProductSizes: item.productSizes ?? "",
        ProductColor: item.productColor ?? "",
      })),
      Page: response.page || page,
      PageSize: response.pageSize || pageSize,
      PageCount: Math.max(response.pageCount || 1, 1),
      TotalCount: response.totalCount ?? 0,
    };
  };
}
