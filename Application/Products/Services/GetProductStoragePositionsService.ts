import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IProductRepository } from "@/Application/Repos/Product/Interface/IProductRepository";
import { ProductRepository } from "@/Infrastructure/Repositories/ProductRepository";
import type { GetProductStoragePositionsServiceInputDTO } from "../DTOs/Input/GetProductStoragePositionsServiceInputDTO";
import type { GetProductStoragePositionsServiceOutputDTO } from "../DTOs/Output/GetProductStoragePositionsServiceOutputDTO";
import type { IGetProductStoragePositionsService } from "../Interfaces/IGetProductStoragePositionsService";

export class GetProductStoragePositionsService
  implements IGetProductStoragePositionsService
{
  private readonly product: IProductRepository;

  constructor(http: IHttpMethod) {
    this.product = new ProductRepository(http);
  }

  GetByProductColorSize = async (
    input: GetProductStoragePositionsServiceInputDTO,
  ): Promise<GetProductStoragePositionsServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه کالا نامعتبر است.");
    }

    if (!Number.isFinite(input.ColorId) || input.ColorId <= 0) {
      throw new Error("شناسه رنگ نامعتبر است.");
    }

    if (!Number.isFinite(input.SizeUnitId) || input.SizeUnitId < 0) {
      throw new Error("شناسه سایز نامعتبر است.");
    }

    const response = await this.product.GetStoragePositions(
      input.ProductId,
      input.ColorId,
      input.SizeUnitId,
    );

    return {
      ProductId: response.productId,
      ProductName: response.productName,
      ProductCode: response.productCode ?? null,
      ColorId: response.colorId,
      SizeUnitId: response.sizeUnitId,
      StoragePositions: (response.storagePositions ?? []).map((item) => ({
        StoragePositionId: item.storagePositionId,
        StoragePositionName: item.storagePositionName,
        StockId: item.stockId,
        StockName: item.stockName,
        Count: item.count,
        ProductUnit: item.productUnit,
      })),
    };
  };
}
