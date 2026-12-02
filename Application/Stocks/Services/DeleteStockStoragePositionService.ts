import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { DeleteStockStoragePositionServiceOutputDTO } from "../DTOs/Output/DeleteStockStoragePositionServiceOutputDTO";
import type { IDeleteStockStoragePositionService } from "../Interfaces/IDeleteStockStoragePositionService";

export class DeleteStockStoragePositionService
  implements IDeleteStockStoragePositionService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Delete = async (
    storagePositionId: number,
  ): Promise<DeleteStockStoragePositionServiceOutputDTO> => {
    try {
      await this.repo.Stock.SoftDeleteStoragePosition(storagePositionId);

      return {
        Success: true,
        Message: "موقعیت انبارش با موفقیت حذف شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "حذف موقعیت انبارش ناموفق بود."),
      };
    }
  };
}
