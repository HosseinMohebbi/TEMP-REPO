import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { CreateStockManagerServiceInputDTO } from "../DTOs/Input/CreateStockManagerServiceInputDTO";
import type { CreateStockManagerServiceOutputDTO } from "../DTOs/Output/CreateStockManagerServiceOutputDTO";
import type { ICreateStockManagerService } from "../Interfaces/ICreateStockManagerService";

export class CreateStockManagerService implements ICreateStockManagerService {
  private readonly repo: IRepository;

  constructor(http: IHttp) {
    this.repo = new Repository(http);
  }

  Create = async (
    input: CreateStockManagerServiceInputDTO,
  ): Promise<CreateStockManagerServiceOutputDTO> => {
    try {
      const response = await this.repo.Stock.CreateManager({
        stockId: input.StockId,
        userId: input.UserId,
        startAt: input.StartAt,
        endAt: input.EndAt,
      });

      return {
        Success: true,
        Message: "مدیر انبار با موفقیت ثبت شد.",
        StockManagerId: response.stockManagerId,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ثبت مدیر انبار ناموفق بود.",
        StockManagerId: null,
      };
    }
  };
}
