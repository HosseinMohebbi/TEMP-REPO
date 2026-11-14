import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetStockStoragePositionsServiceOutputDTO } from "../DTOs/Output/GetStockStoragePositionsServiceOutputDTO";
import type { IGetStockStoragePositionsService } from "../Interfaces/IGetStockStoragePositionsService";

export class GetStockStoragePositionsService
  implements IGetStockStoragePositionsService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetByStockId = async (
    stockId: number,
  ): Promise<GetStockStoragePositionsServiceOutputDTO> => {
    const response = await this.repo.Stock.GetStoragePositions(stockId);

    return {
      Items: (response.storagePositions ?? []).map((item) => ({
        Id: item.id,
        Name: item.name,
      })),
    };
  };
}
