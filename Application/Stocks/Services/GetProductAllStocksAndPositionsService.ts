import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductAllStocksAndPositionsServiceInputDTO } from "../DTOs/Input/GetProductAllStocksAndPositionsServiceInputDTO";
import type { GetProductAllStocksAndPositionsServiceOutputDTO } from "../DTOs/Output/GetProductAllStocksAndPositionsServiceOutputDTO";
import type { IGetProductAllStocksAndPositionsService } from "../Interfaces/IGetProductAllStocksAndPositionsService";

export class GetProductAllStocksAndPositionsService
  implements IGetProductAllStocksAndPositionsService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetByProductId = async (
    input: GetProductAllStocksAndPositionsServiceInputDTO,
  ): Promise<GetProductAllStocksAndPositionsServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه محصول نامعتبر است.");
    }

    const response = await this.repo.Stock.GetProductAllStocksAndPositions(
      input.ProductId,
    );

    return {
      Items: (response.items ?? []).map((item) => ({
        Id: item.id,
        Name: item.name,
        ProductCode: item.productCode,
        PictureFileId: item.pictureFileId,
        BrandName: item.brandName,
        Type: item.type,
        Count: item.count,
        UnitName: item.unitName,
        ColorName: item.colorName,
        SizeName: item.sizeName,
        Stocks: (item.stocks ?? []).map((stock) => ({
          Id: stock.id,
          Name: stock.name,
          Positions: (stock.positions ?? []).map((position) => ({
            Id: position.id,
            Name: position.name,
            Count: position.count,
          })),
        })),
      })),
    };
  };
}
