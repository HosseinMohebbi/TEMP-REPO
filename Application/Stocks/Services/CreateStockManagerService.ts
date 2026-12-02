import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { CreateStockManagerServiceInputDTO } from "../DTOs/Input/CreateStockManagerServiceInputDTO";
import type { CreateStockManagerServiceOutputDTO } from "../DTOs/Output/CreateStockManagerServiceOutputDTO";
import type { ICreateStockManagerService } from "../Interfaces/ICreateStockManagerService";

export class CreateStockManagerService implements ICreateStockManagerService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (
    input: CreateStockManagerServiceInputDTO,
  ): Promise<CreateStockManagerServiceOutputDTO> => {
    try {
      const response = await this.repo.Stock.CreateKeeper(input.StockId, {
        userId: input.UserId,
        startAt: input.StartAt,
        endAt: input.EndAt,
      });

      return {
        Success: true,
        Message: "انباردار با موفقیت ثبت شد.",
        StockManagerId: response?.stockKeeperId ?? response?.id ?? null,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ثبت انباردار ناموفق بود.",
        StockManagerId: null,
      };
    }
  };
}
