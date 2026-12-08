import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetInventoryStatusesServiceOutputDTO } from "../DTOs/Output/GetInventoryStatusesServiceOutputDTO";
import type { IGetInventoryStatusesService } from "../Interfaces/IGetInventoryStatusesService";

export class GetInventoryStatusesService implements IGetInventoryStatusesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetStatuses = async (): Promise<GetInventoryStatusesServiceOutputDTO> => {
    const response = await this.repo.Stock.GetInventoryStatuses();

    return {
      TotalReceiptCount: response.totalReceiptCount ?? 0,
      TotalSendCount: response.totalSendCount ?? 0,
      TotalInStockCount: response.totalInStockCount ?? 0,
      TotalAvailable: response.totalAvailble ?? 0,
    };
  };
}
