import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetStockManagersServiceOutputDTO } from "../DTOs/Output/GetStockManagersServiceOutputDTO";
import type { IGetStockManagersService } from "../Interfaces/IGetStockManagersService";

export class GetStockManagersService implements IGetStockManagersService {
  private readonly repo: IRepository;

  constructor(http: IHttp) {
    this.repo = new Repository(http);
  }

  GetByStockId = async (
    stockId: number,
  ): Promise<GetStockManagersServiceOutputDTO> => {
    const response = await this.repo.Stock.GetManagers(stockId);

    return {
      Items: (response.managers ?? []).map((item) => ({
        Id: item.id,
        UserId: item.userId,
        Name: item.name,
        PhoneNumber: item.phoneNumber,
        StartAt: item.startAt,
        EndAt: item.endAt,
        IsActive: item.isActive,
      })),
    };
  };
}
