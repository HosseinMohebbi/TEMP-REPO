import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { DeleteStockManagerServiceOutputDTO } from "../DTOs/Output/DeleteStockManagerServiceOutputDTO";
import type { IDeleteStockManagerService } from "../Interfaces/IDeleteStockManagerService";

export class DeleteStockManagerService implements IDeleteStockManagerService {
  private readonly repo: IRepository;

  constructor(http: IHttp) {
    this.repo = new Repository(http);
  }

  Delete = async (
    stockManagerId: number,
  ): Promise<DeleteStockManagerServiceOutputDTO> => {
    try {
      await this.repo.Stock.SoftDeleteManager(stockManagerId);

      return {
        Success: true,
        Message: "مدیر انبار با موفقیت حذف شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "حذف مدیر انبار ناموفق بود.",
      };
    }
  };
}
