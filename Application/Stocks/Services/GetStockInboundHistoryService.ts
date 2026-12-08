import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetStockInboundHistoryServiceInputDTO } from "../DTOs/Input/GetStockInboundHistoryServiceInputDTO";
import type { GetStockInboundHistoryServiceOutputDTO } from "../DTOs/Output/GetStockInboundHistoryServiceOutputDTO";
import type { IGetStockInboundHistoryService } from "../Interfaces/IGetStockInboundHistoryService";

export class GetStockInboundHistoryService
  implements IGetStockInboundHistoryService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetHistory = async (
    input: GetStockInboundHistoryServiceInputDTO = {},
  ): Promise<GetStockInboundHistoryServiceOutputDTO> => {
    const page = Math.max(1, Math.floor(Number(input.Page) || 1));
    const pageSize = Math.max(1, Math.floor(Number(input.PageSize) || 10));
    const stockId =
      input.StockId != null && Number.isFinite(input.StockId) && input.StockId > 0
        ? input.StockId
        : null;
    const productId =
      input.ProductId != null &&
      Number.isFinite(input.ProductId) &&
      input.ProductId > 0
        ? input.ProductId
        : null;
    const searchQuery = input.SearchQuery?.trim() || null;

    const response = await this.repo.Stock.GetInboundHistory({
      stockId,
      productId,
      searchQuery,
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
