import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetStockManagersServiceInputDTO } from "../DTOs/Input/GetStockManagersServiceInputDTO";
import type { GetStockManagersServiceOutputDTO } from "../DTOs/Output/GetStockManagersServiceOutputDTO";
import type { IGetStockManagersService } from "../Interfaces/IGetStockManagersService";

function isKeeperActive(
  endAt: string | null | undefined,
  nowMs: number,
): boolean {
  if (!endAt) {
    return true;
  }

  const endDate = new Date(endAt);
  if (Number.isNaN(endDate.getTime())) {
    return true;
  }

  return endDate.getTime() > nowMs;
}

export class GetStockManagersService implements IGetStockManagersService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetStockManagersServiceInputDTO = {},
  ): Promise<GetStockManagersServiceOutputDTO> => {
    const pageSize = input.PageCount ?? 100;
    const response = await this.repo.Stock.GetKeepers({
      stockId: input.StockId,
      searchQuery: input.SearchQuery,
      page: input.Page ?? 1,
      pageCount: pageSize,
    });
    const nowMs = Date.now();

    return {
      Items: (response.keepers ?? []).map((item) => ({
        Id: item.id,
        UserId: item.userId,
        UserName: item.userName?.trim() || "یافت نشد",
        FullName:
          item.fullName?.trim() || item.userName?.trim() || "یافت نشد",
        StockId: item.stockId,
        StockName: item.stockName?.trim() || "یافت نشد",
        StartAt: item.startAt,
        EndAt: item.endAt,
        IsActive: isKeeperActive(item.endAt, nowMs),
      })),
      Page: response.page,
      TotalPages: Math.max(response.pageCount, 1),
      TotalCount: response.totalCount,
      PageSize: pageSize,
    };
  };
}
