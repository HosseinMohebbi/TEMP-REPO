import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductStockStoragePositionsListServiceInputDTO } from "../DTOs/Input/GetProductStockStoragePositionsListServiceInputDTO";
import type { GetProductStockStoragePositionsListServiceOutputDTO } from "../DTOs/Output/GetProductStockStoragePositionsListServiceOutputDTO";
import type { IGetProductStockStoragePositionsListService } from "../Interfaces/IGetProductStockStoragePositionsListService";

export class GetProductStockStoragePositionsListService
  implements IGetProductStockStoragePositionsListService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetByProductAndStock = async (
    input: GetProductStockStoragePositionsListServiceInputDTO,
  ): Promise<GetProductStockStoragePositionsListServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه محصول نامعتبر است.");
    }

    if (!Number.isFinite(input.StockId) || input.StockId <= 0) {
      throw new Error("شناسه انبار نامعتبر است.");
    }

    const response = await this.repo.Product.GetStockStoragePositionsList(
      input.ProductId,
      input.StockId,
    );

    return {
      ProductId: response.productId,
      ProductName: response.productName,
      ProductCode: response.productCode ?? null,
      StockId: response.stockId,
      StockName: response.stockName,
      StoragePositions: (response.storagePositions ?? []).map((item) => ({
        StoragePositionId: item.storagePositionId,
        StoragePositionName: item.storagePositionName,
        Count: item.count,
      })),
    };
  };
}
