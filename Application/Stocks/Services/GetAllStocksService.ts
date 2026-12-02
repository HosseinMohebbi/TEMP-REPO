import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAllStocksServiceInputDTO } from "../DTOs/Input/GetAllStocksServiceInputDTO";
import type { GetAllStocksServiceOutputDTO } from "../DTOs/Output/GetAllStocksServiceOutputDTO";
import type { IGetAllStocksService } from "../Interfaces/IGetAllStocksService";

export class GetAllStocksService implements IGetAllStocksService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetAllStocksServiceInputDTO = {},
  ): Promise<GetAllStocksServiceOutputDTO> => {
    const pageSize = input.PageCount ?? 10;
    const response = await this.repo.Stock.GetAll({
      searchQuery: input.SearchQuery,
      page: input.Page ?? 1,
      pageCount: pageSize,
    });

    return {
      Items: (response.stocks ?? []).map((item) => ({
        Id: item.id,
        Name: item.name,
        Address: item.address,
        ManagerUserId: item.managerUserId ?? null,
        StoragePositions: (item.storagePositions ?? []).map((position) => ({
          Id: position.id,
          Name: position.name,
        })),
        Managers: (item.keepers ?? item.managers ?? []).map((keeper) => ({
          Id: keeper.id,
          Name: keeper.fullName?.trim() || keeper.name?.trim() || "یافت نشد",
        })),
      })),
      Page: response.page,
      TotalPages: Math.max(response.pageCount, 1),
      TotalCount: response.totalCount,
      PageSize: pageSize,
    };
  };
}
