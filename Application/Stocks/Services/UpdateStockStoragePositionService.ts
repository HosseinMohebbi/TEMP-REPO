import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { UpdateStockStoragePositionServiceInputDTO } from "../DTOs/Input/UpdateStockStoragePositionServiceInputDTO";
import type { UpdateStockStoragePositionServiceOutputDTO } from "../DTOs/Output/UpdateStockStoragePositionServiceOutputDTO";
import type { IUpdateStockStoragePositionService } from "../Interfaces/IUpdateStockStoragePositionService";

export class UpdateStockStoragePositionService
  implements IUpdateStockStoragePositionService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Update = async (
    input: UpdateStockStoragePositionServiceInputDTO,
  ): Promise<UpdateStockStoragePositionServiceOutputDTO> => {
    try {
      await this.repo.Stock.UpdateStoragePosition(input.StoragePositionId, {
        name: input.Name,
      });

      return {
        Success: true,
        Message: "موقعیت انبارش با موفقیت به‌روزرسانی شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "ویرایش موقعیت انبارش ناموفق بود."),
      };
    }
  };
}
