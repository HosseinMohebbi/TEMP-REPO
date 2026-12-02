import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { CreateStockStoragePositionServiceInputDTO } from "../DTOs/Input/CreateStockStoragePositionServiceInputDTO";
import type { CreateStockStoragePositionServiceOutputDTO } from "../DTOs/Output/CreateStockStoragePositionServiceOutputDTO";
import type { ICreateStockStoragePositionService } from "../Interfaces/ICreateStockStoragePositionService";

export class CreateStockStoragePositionService
  implements ICreateStockStoragePositionService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (
    input: CreateStockStoragePositionServiceInputDTO,
  ): Promise<CreateStockStoragePositionServiceOutputDTO> => {
    try {
      const response = await this.repo.Stock.CreateStoragePosition(
        input.StockId,
        {
          name: input.Name,
        },
      );

      if (response == null || response.storagePositionId == null) {
        return {
          Success: false,
          Message: "این موقعیت انبارش قبلا تعریف شده است",
          StoragePositionId: null,
        };
      }

      return {
        Success: true,
        Message: "موقعیت انبارش با موفقیت ثبت شد.",
        StoragePositionId: response.storagePositionId,
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "ثبت موقعیت انبارش ناموفق بود."),
        StoragePositionId: null,
      };
    }
  };
}
