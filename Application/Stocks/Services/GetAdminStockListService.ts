import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAdminStockListServiceInputDTO } from "../DTOs/Input/GetAdminStockListServiceInputDTO";
import type { GetAdminStockListServiceOutputDTO } from "../DTOs/Output/GetAdminStockListServiceOutputDTO";
import type { IGetAdminStockListService } from "../Interfaces/IGetAdminStockListService";

export class GetAdminStockListService implements IGetAdminStockListService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetList = async (
    input: GetAdminStockListServiceInputDTO = {},
  ): Promise<GetAdminStockListServiceOutputDTO> => {
    const pageNumber = Math.max(1, Math.floor(Number(input.PageNumber) || 1));
    const pageSize = Math.max(1, Math.floor(Number(input.PageSize) || 10));
    const searchQuery = input.SearchQuery?.trim() || undefined;

    const listResponse =
      await this.repo.Product.GetAllCountAndStoragePositions({
        pageNumber,
        pageSize,
        searchQuery,
      });

    const products = listResponse.products ?? [];

    const nested = await Promise.all(
      products.map(async (product) => {
        try {
          const detail =
            await this.repo.Stock.GetProductSizesAndColorsStoragePositions(
              product.id,
              { page: 1, pageSize: 200 },
            );

          return {
            Id: product.id,
            Name: product.name ?? "",
            ProductCode: product.productCode ?? "",
            ImageFileId:
              product.imageFileId && product.imageFileId > 0
                ? product.imageFileId
                : null,
            Count: product.count ?? 0,
            Stocks: (detail.stocks ?? []).map((stock) => ({
              Id: stock.id,
              Name: stock.stockName ?? "",
              TotalCount: stock.totalCount ?? 0,
              Positions: (stock.positions ?? []).map((position) => ({
                Id: position.id,
                Name: position.storePosition ?? "",
                Count: position.count ?? 0,
              })),
            })),
          };
        } catch {
          return {
            Id: product.id,
            Name: product.name ?? "",
            ProductCode: product.productCode ?? "",
            ImageFileId:
              product.imageFileId && product.imageFileId > 0
                ? product.imageFileId
                : null,
            Count: product.count ?? 0,
            Stocks: (product.stocks ?? []).map((stockName, index) => ({
              Id: -(index + 1),
              Name: stockName,
              TotalCount: 0,
              Positions: (product.storagePositions ?? []).map(
                (positionName, positionIndex) => ({
                  Id: -(positionIndex + 1),
                  Name: positionName,
                  Count: 0,
                }),
              ),
            })),
          };
        }
      }),
    );

    return {
      Items: nested,
      PageNumber: listResponse.pageNumber || pageNumber,
      PageSize: listResponse.pageSize || pageSize,
      PageCount: Math.max(listResponse.pageCount || 1, 1),
      TotalCount: listResponse.totalCount ?? 0,
    };
  };
}
