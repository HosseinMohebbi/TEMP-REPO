import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAllProductsCountAndStoragePositionsServiceInputDTO } from "../DTOs/Input/GetAllProductsCountAndStoragePositionsServiceInputDTO";
import type { GetAllProductsCountAndStoragePositionsServiceOutputDTO } from "../DTOs/Output/GetAllProductsCountAndStoragePositionsServiceOutputDTO";
import type { IGetAllProductsCountAndStoragePositionsService } from "../Interfaces/IGetAllProductsCountAndStoragePositionsService";

export class GetAllProductsCountAndStoragePositionsService
  implements IGetAllProductsCountAndStoragePositionsService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetAllProductsCountAndStoragePositionsServiceInputDTO = {},
  ): Promise<GetAllProductsCountAndStoragePositionsServiceOutputDTO> => {
    const pageNumber = Math.max(1, Math.floor(Number(input.PageNumber) || 1));
    const pageSize = Math.max(1, Math.floor(Number(input.PageSize) || 10));
    const searchQuery = input.SearchQuery?.trim() || undefined;

    const response =
      await this.repo.Product.GetAllCountAndStoragePositions({
        pageNumber,
        pageSize,
        searchQuery,
      });

    return {
      Products: (response.products ?? []).map((item) => ({
        Id: item.id,
        ImageFileId: item.imageFileId ?? 0,
        Name: item.name ?? "",
        ProductCode: item.productCode ?? "",
        Stocks: item.stocks ?? [],
        Count: item.count ?? 0,
        StoragePositions: item.storagePositions ?? [],
      })),
      PageNumber: response.pageNumber || pageNumber,
      PageSize: response.pageSize || pageSize,
      PageCount: Math.max(response.pageCount || 1, 1),
      TotalCount: response.totalCount ?? 0,
    };
  };
}
