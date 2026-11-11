import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { UpdateStockStoragePositionServiceInputDTO } from "../DTOs/Input/UpdateStockStoragePositionServiceInputDTO";
import type { UpdateStockStoragePositionServiceOutputDTO } from "../DTOs/Output/UpdateStockStoragePositionServiceOutputDTO";
import type { IUpdateStockStoragePositionService } from "../Interfaces/IUpdateStockStoragePositionService";

export class UpdateStockStoragePositionService
  implements IUpdateStockStoragePositionService
{
  private readonly repo: IRepository;

  constructor(http: IHttp) {
    this.repo = new Repository(http);
  }

  Update = async (
    input: UpdateStockStoragePositionServiceInputDTO,
  ): Promise<UpdateStockStoragePositionServiceOutputDTO> => {
    try {
      await this.repo.Stock.UpdateStoragePosition({
        storagePositionId: input.StoragePositionId,
        name: input.Name,
      });

      return {
        Success: true,
        Message: "موقعیت انبارش با موفقیت به‌روزرسانی شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ویرایش موقعیت انبارش ناموفق بود.",
      };
    }
  };
}
