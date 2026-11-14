import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { UpdateStockManagerServiceInputDTO } from "../DTOs/Input/UpdateStockManagerServiceInputDTO";
import type { UpdateStockManagerServiceOutputDTO } from "../DTOs/Output/UpdateStockManagerServiceOutputDTO";
import type { IUpdateStockManagerService } from "../Interfaces/IUpdateStockManagerService";

export class UpdateStockManagerService implements IUpdateStockManagerService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Update = async (
    input: UpdateStockManagerServiceInputDTO,
  ): Promise<UpdateStockManagerServiceOutputDTO> => {
    try {
      await this.repo.Stock.UpdateKeeper(input.StockManagerId, {
        startAt: input.StartAt,
        endAt: input.EndAt,
      });

      return {
        Success: true,
        Message: "اطلاعات انباردار با موفقیت به‌روزرسانی شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ویرایش انباردار ناموفق بود.",
      };
    }
  };
}
