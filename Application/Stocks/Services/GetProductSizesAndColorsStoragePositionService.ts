import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductSizesAndColorsStoragePositionServiceInputDTO } from "../DTOs/Input/GetProductSizesAndColorsStoragePositionServiceInputDTO";
import type { GetProductSizesAndColorsStoragePositionServiceOutputDTO } from "../DTOs/Output/GetProductSizesAndColorsStoragePositionServiceOutputDTO";
import type { IGetProductSizesAndColorsStoragePositionService } from "../Interfaces/IGetProductSizesAndColorsStoragePositionService";

export class GetProductSizesAndColorsStoragePositionService
  implements IGetProductSizesAndColorsStoragePositionService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetByProductId = async (
    input: GetProductSizesAndColorsStoragePositionServiceInputDTO,
  ): Promise<GetProductSizesAndColorsStoragePositionServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه محصول نامعتبر است.");
    }

    const page = Math.max(1, Math.floor(Number(input.Page) || 1));
    const pageSize = Math.max(1, Math.floor(Number(input.PageSize) || 10));

    const response =
      await this.repo.Stock.GetProductSizesAndColorsStoragePositions(
        input.ProductId,
        { page, pageSize },
      );

    return {
      Stocks: (response.stocks ?? []).map((stock) => ({
        Id: stock.id,
        StockName: stock.stockName ?? "",
        TotalCount: stock.totalCount ?? 0,
        Positions: (stock.positions ?? []).map((position) => ({
          Id: position.id,
          StorePosition: position.storePosition ?? "",
          Count: position.count ?? 0,
        })),
      })),
      Page: response.page || page,
      PageSize: response.pageSize || pageSize,
      PageCount: Math.max(response.pageCount || 1, 1),
      TotalCount: response.totalCount ?? 0,
    };
  };
}
