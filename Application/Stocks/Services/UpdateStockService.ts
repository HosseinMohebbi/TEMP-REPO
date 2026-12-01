import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { UpdateStockServiceInputDTO } from "../DTOs/Input/UpdateStockServiceInputDTO";
import type { UpdateStockServiceOutputDTO } from "../DTOs/Output/UpdateStockServiceOutputDTO";
import type { IUpdateStockService } from "../Interfaces/IUpdateStockService";

export class UpdateStockService implements IUpdateStockService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Update = async (
    input: UpdateStockServiceInputDTO,
  ): Promise<UpdateStockServiceOutputDTO> => {
    try {
      await this.repo.Stock.Update(input.Id, {
        name: input.Name,
        address: input.Address,
        managerUserId: input.ManagerUserId,
      });

      return {
        Success: true,
        Message: "اطلاعات انبار با موفقیت به‌روزرسانی شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ویرایش انبار ناموفق بود.",
      };
    }
  };
}
